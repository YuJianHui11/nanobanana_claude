/**
 * 客户端服务：调用后端 API 生成图片编辑结果
 */

export interface GenerationResult {
  images: string[];
  text: string;
}

export async function generateImageWithGemini(
  imageBase64: string,
  prompt: string
): Promise<GenerationResult> {
  try {
    const response = await fetch('/api/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        imageBase64,
        prompt,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || `HTTP ${response.status}`);
    }

    const data = await response.json();
    console.log("Generation API response:", data);

    if (!data.success) {
      throw new Error(data.error || 'Generation failed');
    }

    console.log("Images:", data.images);
    console.log("Text:", data.text);

    return {
      images: data.images || [],
      text: data.text || '',
    };
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    throw new Error(`Failed to generate result: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}
