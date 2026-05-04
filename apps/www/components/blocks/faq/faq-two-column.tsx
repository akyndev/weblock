import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface FaqTwoColumnProps {
  className?: string
}

const faqs = [
  {
    question: "Do I need to install a package?",
    answer:
      "No. weblock gives you source code that you copy into your app, just like shadcn/ui."
  },
  {
    question: "Will it match my theme?",
    answer:
      "Yes. Blocks use semantic shadcn tokens such as background, foreground, muted, and border."
  },
  {
    question: "Can I edit the blocks?",
    answer:
      "Absolutely. The code belongs in your project, so you can change copy, layout, and behavior freely."
  },
  {
    question: "Does it support dark mode?",
    answer:
      "Every block is designed with dark mode in mind and follows your existing theme provider."
  }
]

/**
 * @block faq-two-column
 * @title FAQ Two Column
 * @description A clean two-column FAQ section for docs and marketing pages.
 * @category faq
 * @variants two-column
 * @registryDependencies badge
 */
export function FaqTwoColumn({ className }: FaqTwoColumnProps) {
  return (
    <section
      className={cn(
        "bg-background text-foreground w-full py-20 ps-4 pe-4 sm:ps-6 sm:pe-6 md:py-28 lg:ps-8 lg:pe-8",
        className
      )}
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.72fr_1fr]">
        <div>
          <Badge variant="secondary">FAQ</Badge>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-balance md:text-5xl">
            Common questions, answered clearly.
          </h2>
          <p className="text-muted-foreground mt-4 md:text-lg">
            Everything developers usually ask before adding weblock to a
            shadcn/ui project.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {faqs.map((faq) => (
            <article
              key={faq.question}
              className="bg-card rounded-xl border p-5"
            >
              <h3 className="leading-6 font-semibold">{faq.question}</h3>
              <p className="text-muted-foreground mt-3 text-sm leading-6">
                {faq.answer}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FaqTwoColumn
