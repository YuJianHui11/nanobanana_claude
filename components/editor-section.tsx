"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Upload, ImageIcon, Sparkles, AlertCircle, Check, Download } from "lucide-react"
import { generateImageWithGemini, type GenerationResult } from "@/lib/gemini"
import { Alert, AlertDescription } from "@/components/ui/alert"

export function EditorSection() {
  const [prompt, setPrompt] = useState("")
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [generatedResult, setGeneratedResult] = useState<GenerationResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setUploadedImage(reader.result as string)
        setError(null)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleGenerate = async () => {
    if (!uploadedImage || !prompt.trim()) {
      setError("Please upload an image and enter a prompt")
      return
    }

    setIsLoading(true)
    setError(null)
    setGeneratedResult(null)

    try {
      // 从 data URL 中提取 base64
      const base64Data = uploadedImage.includes(",")
        ? uploadedImage.split(",")[1]
        : uploadedImage

      const result = await generateImageWithGemini(base64Data, prompt)
      setGeneratedResult(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate result")
      console.error("Generation error:", err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleDownloadImage = (imageData: string, index: number) => {
    try {
      // 检查是否是 data URL 格式
      const isDataUrl = imageData.startsWith('data:');

      if (isDataUrl) {
        // 直接使用 data URL
        const link = document.createElement('a');
        link.href = imageData;
        link.download = `nano-banana-image-${index + 1}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        // 如果是 base64，转换为 data URL
        const dataUrl = `data:image/png;base64,${imageData}`;
        const link = document.createElement('a');
        link.href = dataUrl;
        link.download = `nano-banana-image-${index + 1}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    } catch (err) {
      console.error('Download error:', err);
      setError('Failed to download image');
    }
  }

  return (
    <section id="editor" className="py-20 bg-accent/30">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <p className="text-sm font-medium text-primary mb-2">Get Started</p>
            <h2 className="text-4xl font-bold text-foreground mb-4">Try The AI Editor</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Experience the power of nano-banana's natural language image editing. Transform any photo with simple text
              commands
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Prompt Engine */}
            <Card className="p-6 bg-card border-2 border-primary/20">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Sparkles className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">Prompt Engine</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">Transform your image with AI-powered editing</p>

              <div className="space-y-4">
                <div className="flex gap-2">
                  <Button variant="default" size="sm" className="bg-primary text-primary-foreground">
                    <ImageIcon className="h-4 w-4 mr-2" />
                    Image to Image
                  </Button>
                  <Button variant="outline" size="sm">
                    Text to Image
                  </Button>
                </div>

                {/* Image Upload */}
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="image-upload"
                  />
                  <label htmlFor="image-upload" className="cursor-pointer">
                    {uploadedImage ? (
                      <img
                        src={uploadedImage || "/placeholder.svg"}
                        alt="Uploaded"
                        className="max-h-40 mx-auto rounded-lg"
                      />
                    ) : (
                      <>
                        <Upload className="h-12 w-12 mx-auto mb-3 text-muted-foreground" />
                        <p className="text-sm font-medium mb-1">Add Image</p>
                        <p className="text-xs text-muted-foreground">Max 50MB</p>
                      </>
                    )}
                  </label>
                </div>

                {/* Prompt Input */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Main Prompt</label>
                  <Textarea
                    placeholder="A futuristic city powered by nano technology, golden hour lighting, ultra detailed..."
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="min-h-32 resize-none"
                  />
                </div>

                <Button
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  size="lg"
                  onClick={handleGenerate}
                  disabled={isLoading}
                >
                  <Sparkles className="mr-2 h-4 w-4" />
                  {isLoading ? "Generating..." : "Generate Now"}
                </Button>
              </div>
            </Card>

            {/* Output Gallery */}
            <Card className="p-6 bg-card border-2 border-border">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 rounded-lg bg-primary/10">
                  <ImageIcon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">Output Gallery</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">Your ultra-fast AI creations appear here instantly</p>

              {error && (
                <Alert variant="destructive" className="mb-4">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {isLoading && (
                <div className="border-2 border-dashed border-border rounded-lg p-12 flex flex-col items-center justify-center min-h-96">
                  <div className="animate-spin p-4 rounded-full border-4 border-primary/20 border-t-primary mb-4">
                    <Sparkles className="h-8 w-8 text-primary" />
                  </div>
                  <p className="font-medium mb-2">Generating your result...</p>
                  <p className="text-sm text-muted-foreground text-center">
                    Processing your image with Gemini AI
                  </p>
                </div>
              )}

              {!isLoading && generatedResult && (
                <div className="space-y-4">
                  {generatedResult.images.length > 0 && (
                    <div className="border-2 border-dashed border-border rounded-lg p-6 bg-accent/10">
                      <div className="p-3 rounded-full bg-green-100 dark:bg-green-900 mb-4 w-fit mx-auto">
                        <Check className="h-6 w-6 text-green-600 dark:text-green-400" />
                      </div>
                      <p className="font-medium mb-4 text-center">Generation Complete!</p>
                      <div className="grid grid-cols-1 gap-4">
                        {generatedResult.images.map((image, index) => (
                          <div key={index} className="rounded-lg overflow-hidden border border-border">
                            <img
                              src={image}
                              alt={`Generated image ${index + 1}`}
                              className="w-full h-auto"
                            />
                            <div className="bg-card p-3 flex gap-2">
                              <Button
                                size="sm"
                                variant="default"
                                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                                onClick={() => handleDownloadImage(image, index)}
                              >
                                <Download className="h-4 w-4 mr-2" />
                                Download
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {generatedResult.text && (
                    <div className="border-2 border-dashed border-border rounded-lg p-4 bg-white dark:bg-slate-900">
                      <p className="text-sm font-medium mb-2">AI Description:</p>
                      <p className="text-sm text-muted-foreground whitespace-pre-wrap">{generatedResult.text}</p>
                    </div>
                  )}
                  {generatedResult.images.length === 0 && !generatedResult.text && (
                    <div className="border-2 border-dashed border-border rounded-lg p-12 flex flex-col items-center justify-center min-h-96">
                      <AlertCircle className="h-12 w-12 text-yellow-600 dark:text-yellow-400 mb-4" />
                      <p className="font-medium mb-2">No results generated</p>
                      <p className="text-sm text-muted-foreground text-center">Try a different prompt</p>
                    </div>
                  )}
                </div>
              )}

              {!isLoading && !generatedResult && (
                <div className="border-2 border-dashed border-border rounded-lg p-12 flex flex-col items-center justify-center min-h-96">
                  <div className="p-4 rounded-full bg-muted mb-4">
                    <ImageIcon className="h-12 w-12 text-muted-foreground" />
                  </div>
                  <p className="font-medium mb-2">Ready for Instant generation</p>
                  <p className="text-sm text-muted-foreground text-center">Enter your prompt and unleash the power</p>
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
