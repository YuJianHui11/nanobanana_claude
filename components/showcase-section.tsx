import { Card } from "@/components/ui/card"

const showcaseItems = [
  {
    title: "Character Consistency",
    description: "Maintain character features across multiple edits",
    image: "/placeholder.svg?height=400&width=600",
  },
  {
    title: "Scene Preservation",
    description: "Edit elements while keeping the original scene intact",
    image: "/placeholder.svg?height=400&width=600",
  },
  {
    title: "Style Transfer",
    description: "Apply artistic styles while maintaining subject identity",
    image: "/placeholder.svg?height=400&width=600",
  },
  {
    title: "Object Manipulation",
    description: "Add, remove, or modify objects naturally",
    image: "/placeholder.svg?height=400&width=600",
  },
  {
    title: "Lighting Control",
    description: "Adjust lighting and atmosphere with text prompts",
    image: "/placeholder.svg?height=400&width=600",
  },
  {
    title: "Background Replacement",
    description: "Seamlessly change backgrounds while preserving subjects",
    image: "/placeholder.svg?height=400&width=600",
  },
]

export function ShowcaseSection() {
  return (
    <section id="showcase" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-sm font-medium text-primary mb-2">Showcase</p>
          <h2 className="text-4xl font-bold text-foreground mb-4">See What's Possible</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore real examples of AI-powered image editing with Nano Banana
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {showcaseItems.map((item, index) => (
            <Card key={index} className="overflow-hidden group cursor-pointer hover:shadow-lg transition-shadow">
              <div className="aspect-video overflow-hidden">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
