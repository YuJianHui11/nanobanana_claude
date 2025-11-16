import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Digital Artist",
    avatar: "/placeholder.svg?height=80&width=80",
    content:
      "Nano Banana has completely transformed my workflow. The character consistency is unmatched, and I can iterate on designs 10x faster than before.",
    rating: 5,
  },
  {
    name: "Marcus Rodriguez",
    role: "Content Creator",
    avatar: "/placeholder.svg?height=80&width=80",
    content:
      "The natural language editing is incredible. I can describe exactly what I want and get perfect results every time. This is the future of image editing.",
    rating: 5,
  },
  {
    name: "Emily Watson",
    role: "Marketing Director",
    avatar: "/placeholder.svg?height=80&width=80",
    content:
      "We use Nano Banana for all our product photography edits. The quality is outstanding and it saves us thousands in production costs.",
    rating: 5,
  },
  {
    name: "David Kim",
    role: "Photographer",
    avatar: "/placeholder.svg?height=80&width=80",
    content:
      "As a professional photographer, I was skeptical at first. But the scene preservation and lighting control are genuinely impressive. It's become an essential tool.",
    rating: 5,
  },
  {
    name: "Lisa Anderson",
    role: "Game Designer",
    avatar: "/placeholder.svg?height=80&width=80",
    content:
      "The multi-image support is a game-changer for creating consistent character designs. Nano Banana understands context better than any other AI tool.",
    rating: 5,
  },
  {
    name: "James Taylor",
    role: "Social Media Manager",
    avatar: "/placeholder.svg?height=80&width=80",
    content:
      "Creating engaging content has never been easier. The speed and quality of Nano Banana help me stay ahead of trends and keep our audience engaged.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-accent/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-sm font-medium text-primary mb-2">Testimonials</p>
          <h2 className="text-4xl font-bold text-foreground mb-4">Loved by Creators</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Join thousands of professionals who trust Nano Banana for their image editing needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6 bg-card">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={testimonial.avatar || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-3">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed">"{testimonial.content}"</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
