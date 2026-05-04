import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from "@/components/ui/accordion"
import { cn } from "@/lib/utils"

interface FaqSerenityProps {
  className?: string
}

const faqs = [
  "Will therapy be uncomfortable at first?",
  "Can sessions be scheduled online?",
  "Is this safe for sensitive experiences?",
  "What if I am not ready to talk yet?"
]

/**
 * @block faq-serenity
 * @title FAQ Serenity
 * @description A two-column wellness FAQ with calm accordion rows.
 * @category faq
 * @variants serenity
 * @registryDependencies accordion
 */
export function FaqSerenity({ className }: FaqSerenityProps) {
  return (
    <section
      className={cn(
        "bg-background text-foreground w-full py-20 ps-4 pe-4 sm:ps-6 sm:pe-6 md:py-28 lg:ps-8 lg:pe-8",
        className
      )}
    >
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[0.7fr_1fr]">
        <div>
          <p className="text-primary text-sm font-medium">Need clarity?</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">
            Your Questions Answered
          </h2>
          <p className="text-muted-foreground mt-4 leading-7">
            A few things people often ask before beginning care.
          </p>
        </div>

        <Accordion
          type="single"
          collapsible
          defaultValue={faqs[0]}
          className="border-y"
        >
          {faqs.map((question, index) => (
            <AccordionItem key={question} value={question}>
              <AccordionTrigger className="py-5 text-base hover:no-underline">
                {question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground max-w-2xl leading-6">
                We move at your pace. Sessions are collaborative, private, and
                shaped around what feels useful for you right now.
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}

export default FaqSerenity
