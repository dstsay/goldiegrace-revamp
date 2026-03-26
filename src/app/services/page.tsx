import Image from 'next/image'
import { Button, Container, Card } from '@/components/ui'
import { FadeUp } from '@/components/motion'
import { services, faqs } from '@/data/services'
import { PageHeader } from '@/components/sections/shared/PageHeader'
import { HowItWorksSection } from '@/components/sections/services/HowItWorksSection'
import { FaqAccordion } from '@/components/sections/services/FaqAccordion'

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Luxury Experience"
        heading="How It Works"
        description="Your journey to confident, effortless beauty begins with a single session."
        headingFont="serif"
      />

      <HowItWorksSection />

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
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <svg className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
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
            <FadeUp>
              <div className="relative">
                <div className="aspect-[4/3] rounded-luxury overflow-hidden">
                  <Image
                    src="/gallery/goldie-grace-3N3A0191.jpg"
                    alt="Virtual makeup consultation"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </FadeUp>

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
                    Your Goldie Grace experience begins the moment you book. Before your session,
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

      <FaqAccordion faqs={faqs} />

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
