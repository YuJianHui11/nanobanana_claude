import { NextRequest, NextResponse } from 'next/server';

// 验证并清理图像数据
function isValidImageUrl(img: any): img is string {
  return typeof img === 'string' && (img.startsWith('data:') || img.startsWith('http'));
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { imageBase64, prompt } = body;

    // 验证输入
    if (!imageBase64 || !prompt) {
      return NextResponse.json(
        { error: "Missing imageBase64 or prompt" },
        { status: 400 }
      );
    }

    // 构建完整的 data URL
    let imageUrl: string;
    if (imageBase64.startsWith('data:')) {
      imageUrl = imageBase64;
    } else {
      imageUrl = `data:image/jpeg;base64,${imageBase64}`;
    }

    // 直接调用 OpenRouter API，支持 modalities 参数用于图像生成
    const apiKey = process.env.NEXT_PUBLIC_OPENROUTER_API_KEY;
    if (!apiKey) {
      throw new Error('API key not configured');
    }

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        'HTTP-Referer': process.env.VERCEL_URL || 'http://localhost:3000',
        'X-Title': 'Nano Banana',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash-image',
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: prompt,
              },
              {
                type: 'image_url',
                image_url: {
                  url: imageUrl,
                },
              },
            ],
          },
        ],
        modalities: ['text', 'image'],
        temperature: 1,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error('OpenRouter API error:', error);
      throw new Error(`OpenRouter API error: ${response.status} ${response.statusText}`);
    }

    const completion = await response.json();

    try {
      console.log("Raw API Response:", JSON.stringify(completion, null, 2));
    } catch (e) {
      console.log("Could not stringify response, logging keys:", Object.keys(completion));
    }

    // 提取生成的图像
    const message = completion.choices[0].message;
    try {
      console.log("Message:", JSON.stringify(message, null, 2));
    } catch (e) {
      console.log("Could not stringify message, logging keys:", Object.keys(message));
    }

    const generatedImages: string[] = [];
    const generatedText: string[] = [];

    // 处理 content 字段
    if (Array.isArray(message.content)) {
      console.log("Content is array, items:", message.content.length);
      message.content.forEach((item: any, idx: number) => {
        console.log(`Item ${idx} type:`, item.type);

        if (item.type === 'text' && item.text) {
          generatedText.push(item.text);
        } else if (item.type === 'image') {
          // 尝试多种方式提取图像
          const possibleImageSources = [
            item.image,
            item.image?.url,
            item.image?.data,
            item.image_url?.url,
          ];

          for (const source of possibleImageSources) {
            if (isValidImageUrl(source)) {
              console.log("Found valid image URL, length:", source.length);
              generatedImages.push(source);
              break;
            }
          }

          // 如果是对象但没找到有效 URL，记录它
          if (item.image && typeof item.image === 'object') {
            console.log("Image is object with keys:", Object.keys(item.image));
          }
        }
      });
    } else if (typeof message.content === 'string') {
      generatedText.push(message.content);
    }

    // 检查 images 字段（有些API可能返回在这里）
    if (message.images && Array.isArray(message.images)) {
      console.log("Found images in message.images:", message.images.length);
      message.images.forEach((img: any) => {
        if (isValidImageUrl(img)) {
          console.log("Found valid image in images array, length:", img.length);
          generatedImages.push(img);
        } else if (typeof img === 'object') {
          console.log("Image object keys:", Object.keys(img));
          // 尝试从对象中提取数据
          if (isValidImageUrl(img.url)) {
            console.log("Found image at img.url");
            generatedImages.push(img.url);
          } else if (isValidImageUrl(img.data)) {
            console.log("Found image at img.data");
            generatedImages.push(img.data);
          } else if (img.image_url && isValidImageUrl(img.image_url.url)) {
            console.log("Found image at img.image_url.url, length:", img.image_url.url.length);
            generatedImages.push(img.image_url.url);
          } else if (img.image_url && isValidImageUrl(img.image_url)) {
            console.log("Found image at img.image_url");
            generatedImages.push(img.image_url);
          }
        }
      });
    }

    console.log(`Final result: ${generatedImages.length} images, ${generatedText.length} text items`);
    // 验证所有返回的都是有效的字符串
    const validImages = generatedImages.filter(img => typeof img === 'string' && img.length > 0);
    console.log(`Valid images: ${validImages.length}`);

    return NextResponse.json({
      success: true,
      images: validImages,
      text: generatedText.join('\n'),
    });
  } catch (error) {
    console.error('API Error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { error: `Failed to generate result: ${errorMessage}` },
      { status: 500 }
    );
  }
}
