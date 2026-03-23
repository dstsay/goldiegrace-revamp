'use client'

import { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import { Button, Container, Card, FadeUp } from '@/components/ui'
import { services, howItWorks, faqs } from '@/data/services'
import { cn } from '@/lib/utils'

export default function ServicesPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  // How It Works — sequential reveal
  const stepsRef = useRef<HTMLDivElement>(null)
  const [stepsVisible, setStepsVisible] = useState(false)

  useEffect(() => {
    const el = stepsRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStepsVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStepsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      {/* Page Header */}
      <section className="pt-32 sm:pt-44 pb-16 sm:pb-24 bg-cream">
        <Container>
          <FadeUp className="text-center max-w-2xl mx-auto">
             <p className="font-sans text-caption uppercase tracking-widest text-burgundy mb-4">
             Luxury Experience
            </p>
            <h1 className="font-serif text-display-xl text-charcoal">
              How It Works
            </h1>
            <p className="mt-4 text-body-lg text-charcoal/70">
              Your journey to confident, effortless beauty begins with a single session.
            </p>
          </FadeUp>
        </Container>
      </section>

      {/* How It Works Steps */}
      <section className="py-20 lg:py-32 bg-stone">
        <Container>
          <div ref={stepsRef} className="grid md:grid-cols-4 gap-8">
            {howItWorks.map((item, index) => {
              // Each step is offset by 250ms; connector draws after the step it leads from
              const stepDelay    = index * 250
              const textDelay    = stepDelay + 150
              const connectorDelay = stepDelay + 300

              return (
                <div key={item.step} className="relative text-center">

                  {/* Step circle — scales in */}
                  <div
                    className="w-16 h-16 mx-auto mb-6 flex items-center justify-center border-2 border-gold rounded-full transition-[transform,opacity] duration-700 ease-out"
                    style={{
                      opacity:   stepsVisible ? 1 : 0,
                      transform: stepsVisible ? 'scale(1)' : 'scale(0.5)',
                      transitionDelay: `${stepDelay}ms`,
                    }}
                  >
                    <span className="font-serif text-2xl text-gold">
                      {String(item.step).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Connector line — draws left → right */}
                  {index < howItWorks.length - 1 && (
                    <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-px bg-gold/30 origin-left transition-transform duration-700 ease-out"
                      style={{
                        transform: stepsVisible ? 'scaleX(1)' : 'scaleX(0)',
                        transitionDelay: `${connectorDelay}ms`,
                      }}
                    />
                  )}

                  {/* Title + description — fades up */}
                  <div
                    className="transition-[transform,opacity] duration-700 ease-out"
                    style={{
                      opacity:   stepsVisible ? 1 : 0,
                      transform: stepsVisible ? 'translateY(0)' : 'translateY(1.25rem)',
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

      {/* Service Tiers */}
      <section className="py-20 lg:py-32 bg-cream">
        <Container>
          <FadeUp className="text-center mb-16">
            <p className="font-sans text-caption uppercase tracking-widest text-burgundy mb-4">
              Choose Your Experience
            </p>
            <h2 className="font-elegant text-display-lg text-charcoal">
              Service Packages
            </h2>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {services.map((service, index) => (
              <FadeUp key={service.id} delay={index * 120}>
              <div className={`relative${service.popular ? ' mt-4' : ''}`}>
                {service.popular && (
                  <div className="absolute -top-4 left-0 right-0 flex justify-center z-10">
                    <span className="bg-gold text-cream font-sans text-caption uppercase tracking-widest px-5 py-1.5 text-xs">
                      Most Popular
                    </span>
                  </div>
                )}
              <Card
                className={`text-center h-full${service.popular ? ' border border-gold' : ''}`}
                padding="lg"
              >

                <h3 className="font-serif text-display-sm text-charcoal mt-2">
                  {service.name}
                </h3>
                <p className="font-sans text-caption uppercase tracking-widest text-gold mt-2">
                  {service.duration}
                </p>

                <div className="my-6 py-6 border-y border-gold/10">
                  <span className="font-serif text-display-lg text-charcoal">
                    ${service.price}
                  </span>
                </div>

                <p className="text-body-sm text-charcoal/70 mb-6">
                  {service.description}
                </p>

                <ul className="space-y-3 text-left mb-8">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-body-sm text-charcoal/70">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  href="/contact"
                  variant={service.popular ? 'primary' : 'outline'}
                  className="w-full"
                >
                  Book Now
                </Button>
              </Card>
              </div>
              </FadeUp>
            ))}
          </div>
        </Container>
      </section>

      {/* What to Expect */}
      <section className="py-20 lg:py-32 bg-stone">
        <Container>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <FadeUp>
              <div className="relative">
                <div className="aspect-[4/3] rounded-luxury overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800&h=600&fit=crop"
                    alt="Virtual makeup consultation"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </FadeUp>

            {/* Content */}
            <FadeUp delay={150}>
              <div>
                <p className="font-sans text-caption uppercase tracking-widest text-burgundy mb-4">
                  Your Session
                </p>
                <h2 className="font-elegant text-display-lg text-charcoal mb-6">
                  What to Expect
                </h2>
                <div className="space-y-4 text-body text-charcoal/70">
                  <p>
                    Your GoldieGrace experience begins the moment you book. Before your session,
                    you&apos;ll receive a brief questionnaire about your style preferences, skill level,
                    and goals. This helps us match you with the perfect artist.
                  </p>
                  <p>
                    During your session, your artist will guide you step-by-step through your
                    makeup application. They&apos;ll share professional tips, answer your questions,
                    and help you understand how to work with your unique features.
                  </p>
                  <p>
                    After your session, you&apos;ll receive a personalized summary including product
                    recommendations and techniques covered. With our Signature and Elite packages,
                    you&apos;ll also receive a recording to reference anytime.
                  </p>
                </div>
              </div>
            </FadeUp>
          </div>
        </Container>
      </section>

      {/* FAQ Section */}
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
              <Card
                key={index}
                className="overflow-hidden"
                padding="none"
                hover={false}
              >
                <button
                  className="w-full px-6 py-5 flex items-center justify-between text-left"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <span className="font-serif text-lg text-charcoal pr-4">
                    {faq.question}
                  </span>
                  <svg
                    className={cn(
                      'w-5 h-5 text-gold flex-shrink-0 transition-transform duration-300',
                      openFaq === index && 'rotate-180'
                    )}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div
                  className={cn(
                    'overflow-hidden transition-all duration-300',
                    openFaq === index ? 'max-h-96' : 'max-h-0'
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

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-champagne">
        <Container>
          <FadeUp className="text-center max-w-2xl mx-auto">
            <h2 className="font-elegant text-display-lg text-charcoal">
              Still Have Questions?
            </h2>
            <p className="mt-4 text-body-lg text-charcoal/70">
              Our team is here to help you find the perfect experience. Reach out and we&apos;ll
              guide you to the right service for your needs.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button href="/contact" variant="primary" size="lg">
                Contact Us
              </Button>
              <Button href="/artists" variant="outline" size="lg">
                Meet Our Artists
              </Button>
            </div>
          </FadeUp>
        </Container>
      </section>
    </>
  )
}
