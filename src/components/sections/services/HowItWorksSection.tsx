'use client'

import { Container } from '@/components/ui'
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'
import { howItWorks } from '@/data/services'

export function HowItWorksSection() {
  const { ref, isVisible } = useIntersectionObserver<HTMLDivElement>({
    threshold: 0.2,
    respectReducedMotion: true,
  })

  return (
    <section className="py-20 lg:py-32 bg-stone">
      <Container>
        <div ref={ref} className="grid md:grid-cols-4 gap-8">
          {howItWorks.map((item, index) => {
            const stepDelay      = index * 250
            const textDelay      = stepDelay + 150
            const connectorDelay = stepDelay + 300

            return (
              <div key={item.step} className="relative text-center">

                {/* Step circle — scales in */}
                <div
                  className="w-16 h-16 mx-auto mb-6 flex items-center justify-center border-2 border-gold rounded-full transition-[transform,opacity] duration-700 ease-out"
                  style={{
                    opacity:   isVisible ? 1 : 0,
                    transform: isVisible ? 'scale(1)' : 'scale(0.5)',
                    transitionDelay: `${stepDelay}ms`,
                  }}
                >
                  <span className="font-serif text-2xl text-gold">
                    {String(item.step).padStart(2, '0')}
                  </span>
                </div>

                {/* Connector line — draws left → right */}
                {index < howItWorks.length - 1 && (
                  <div
                    className="hidden md:block absolute top-8 left-[60%] w-[80%] h-px bg-gold/30 origin-left transition-transform duration-700 ease-out"
                    style={{
                      transform: isVisible ? 'scaleX(1)' : 'scaleX(0)',
                      transitionDelay: `${connectorDelay}ms`,
                    }}
                    aria-hidden="true"
                  />
                )}

                {/* Title + description — fades up */}
                <div
                  className="transition-[transform,opacity] duration-700 ease-out"
                  style={{
                    opacity:   isVisible ? 1 : 0,
                    transform: isVisible ? 'translateY(0)' : 'translateY(1.25rem)',
                    transitionDelay: `${textDelay}ms`,
                  }}
                >
                  <h3 className="font-serif text-display-sm text-charcoal mb-3">
                    {item.title}
                  </h3>
                  <p className="text-body-sm text-charcoal/70">
                    {item.description}
                  </p>
                </div>

              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
