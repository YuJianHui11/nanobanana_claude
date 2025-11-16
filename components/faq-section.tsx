import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "What is Nano Banana?",
    answer:
      "Nano Banana is an advanced AI-powered image editing platform that uses natural language processing to transform images based on simple text prompts. Our model delivers consistent character editing and scene preservation that surpasses other AI tools in the market.",
  },
  {
    question: "How does the image upload work?",
    answer:
      "Simply drag and drop your image or click the upload area to select a file from your device. We support all common image formats (JPG, PNG, WebP) up to 50MB. Once uploaded, you can use text prompts to edit and transform your image.",
  },
  {
    question: "What makes Nano Banana different from other AI editors?",
    answer:
      "Nano Banana excels at character consistency and scene preservation. Unlike other tools, our model maintains the identity and features of subjects across multiple edits while preserving the original scene context. This makes it ideal for professional workflows requiring consistency.",
  },
  {
    question: "Can I use Nano Banana for commercial projects?",
    answer:
      "Yes! All images generated with Nano Banana can be used for commercial purposes. Our Pro and Enterprise plans include full commercial licensing rights. Please review our terms of service for specific details.",
  },
  {
    question: "How fast is the image generation?",
    answer:
      "Nano Banana is optimized for speed. Most edits are completed in 5-15 seconds depending on complexity. Our infrastructure is designed to handle high-volume requests without compromising quality or speed.",
  },
  {
    question: "Do you offer an API?",
    answer:
      "Yes! We offer a comprehensive API for developers and businesses who want to integrate Nano Banana into their applications. API access is available on our Pro and Enterprise plans with detailed documentation and support.",
  },
  {
    question: "What file formats are supported?",
    answer:
      "We support all major image formats including JPG, PNG, WebP, and HEIC. Output images can be downloaded in JPG or PNG format at various quality settings to suit your needs.",
  },
  {
    question: "Is there a free trial?",
    answer:
      "Yes! New users get 10 free credits to try Nano Banana. No credit card required. You can upgrade to a paid plan anytime to get more credits and access advanced features.",
  },
]

export function FaqSection() {
  return (
    <section id="faq" className="py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl">
          <div className="text-center mb-12">
            <p className="text-sm font-medium text-primary mb-2">FAQ</p>
            <h2 className="text-4xl font-bold text-foreground mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground text-lg">Everything you need to know about Nano Banana</p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
