'use client'

import { useState } from 'react'
import { Container, Card } from '@/components/ui'
import { FadeUp } from '@/components/motion'
import { cn } from '@/lib/utils'

interface Faq {
  question: string
  answer: string
}

interface FaqAccordionProps {
  faqs: Faq[]
}

export function FaqAccordion({ faqs }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="py-20 lg:py-32 bg-cream">
      <Container size="narrow">
        <FadeUp className="text-center mb-12">
          <p className="font-sans text-caption uppercase tracking-widest text-burgundy mb-4">
            Questions Answered
          </p>
          <h2 className="font-elegant text-display-lg text-charcoal">
            Frequently Asked Questions
          </h2>
        </FadeUp>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <Card key={index} className="overflow-hidden" padding="none" hover={false}>
              <button
                className="w-full px-6 py-5 flex items-center justify-between text-left"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                aria-expanded={openIndex === index}
              >
                <span className="font-serif text-lg text-charcoal pr-4">
                  {faq.question}
                </span>
                <svg
                  className={cn(
                    'w-5 h-5 text-gold flex-shrink-0 transition-transform duration-300',
                    openIndex === index && 'rotate-180'
                  )}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div
                className={cn(
                  'overflow-hidden transition-all duration-300',
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                )}
              >
                <div className="px-6 pb-5 text-body text-charcoal/70 border-t border-gold/10 pt-4">
                  {faq.answer}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  )
}
