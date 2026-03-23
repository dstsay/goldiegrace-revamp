import { Container } from '@/components/ui'
import { FadeUp } from '@/components/motion'

interface PageHeaderProps {
  eyebrow: string
  heading: string
  description?: string
  /** 'elegant' uses the local ElegantSeasonSerif font; 'serif' uses Playfair Display */
  headingFont?: 'elegant' | 'serif'
}

export function PageHeader({
  eyebrow,
  heading,
  description,
  headingFont = 'elegant',
}: PageHeaderProps) {
  return (
    <section className="pt-32 sm:pt-44 pb-16 sm:pb-24 bg-cream">
      <Container>
        <FadeUp className="text-center max-w-2xl mx-auto">
          <p className="font-sans text-caption uppercase tracking-widest text-burgundy mb-4">
            {eyebrow}
          </p>
          <h1
            className={`${
              headingFont === 'elegant' ? 'font-elegant' : 'font-serif'
            } text-display-xl text-charcoal`}
          >
            {heading}
          </h1>
          {description && (
            <p className="mt-4 text-body-lg text-charcoal/70">{description}</p>
          )}
        </FadeUp>
      </Container>
    </section>
  )
}
