import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface FaqAccordionProps {
  className?: string
}

const faqs = [
  {
    question: "Do I need shadcn/ui installed?",
    answer:
      "Yes. weblock blocks use shadcn primitives and your project theme tokens."
  },
  {
    question: "Can I edit the block source?",
    answer:
      "Absolutely. The block lives in your repository after installation, so it is yours to customize."
  },
  {
    question: "Does this work in dark mode?",
    answer:
      "Yes. Blocks use token-based colors and dark-mode friendly Tailwind classes."
  }
]

/**
 * @block faq-accordion
 * @title FAQ Accordion
 * @description A compact accordion FAQ section using native disclosure elements.
 * @category faq
 * @variants accordion
 * @registryDependencies badge,accordion
 */
export function FaqAccordion({ className }: FaqAccordionProps) {
  return (
    <section
      className={cn(
        "bg-background text-foreground w-full py-20 ps-4 pe-4 sm:ps-6 sm:pe-6 md:py-28 lg:ps-8 lg:pe-8",
        className
      )}
    >
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <Badge variant="secondary">FAQ</Badge>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-balance md:text-5xl">
            Questions before you paste?
          </h2>
        </div>

        <Accordion
          type="single"
          collapsible
          defaultValue={faqs[0]?.question}
          className="mt-10 rounded-2xl border px-5"
        >
          {faqs.map((faq, index) => (
            <AccordionItem
              key={faq.question}
              value={faq.question}
              className={index === faqs.length - 1 ? "border-b-0" : undefined}
            >
              <AccordionTrigger className="text-base hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-7">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}

export default FaqAccordion
