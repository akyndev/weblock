import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { Pin } from "lucide-react"

interface TestimonialsSerenityNotesProps {
  className?: string
}

const notes = [
  "I finally had language for what I was carrying.",
  "The sessions felt practical, warm, and deeply human.",
  "We learned how to speak without hurting each other.",
  "My teen left feeling seen instead of judged."
]

/**
 * @block testimonials-serenity-notes
 * @title Testimonials Serenity Notes
 * @description A soft handwritten-note testimonial row for wellness landing pages.
 * @category testimonials
 * @variants notes
 * @registryDependencies avatar,card
 */
export function TestimonialsSerenityNotes({
  className
}: TestimonialsSerenityNotesProps) {
  return (
    <section
      className={cn(
        "bg-background text-foreground w-full overflow-hidden py-20 ps-4 pe-4 sm:ps-6 sm:pe-6 md:py-28 lg:ps-8 lg:pe-8",
        className
      )}
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-primary text-sm font-medium">Kind words</p>
        <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight md:text-5xl">
          You&apos;re Not Alone. Hear From Others Like You
        </h2>

        <div className="mt-12 grid gap-5 md:grid-cols-4">
          {notes.map((note, index) => (
            <Card
              key={note}
              className="relative min-h-56 rounded-2xl"
              style={{ transform: `rotate(${[-4, 3, -2, 4][index]}deg)` }}
            >
              <CardContent>
                <Pin
                  className="text-primary absolute end-6 -top-3 size-6"
                  aria-hidden="true"
                />
                <div className="flex items-center gap-2 text-sm font-medium">
                  <Avatar size="sm">
                    <AvatarFallback>C</AvatarFallback>
                  </Avatar>
                  Client story
                </div>
                <p className="mt-6 text-sm leading-7">{note}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSerenityNotes
