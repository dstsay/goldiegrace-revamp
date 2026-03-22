import Image from 'next/image'
import { Button, Container, Divider, Card, FadeUp } from '@/components/ui'

export const metadata = {
  title: 'About | GoldieGrace',
  description: 'Learn about GoldieGrace and our mission to empower modern women through personalized beauty consultations.',
}

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <section className="pt-32 sm:pt-44 pb-16 sm:pb-24 bg-cream">
        <Container>
          <FadeUp className="text-center max-w-2xl mx-auto">
            <p className="font-sans text-caption uppercase tracking-widest text-gold mb-4">
              Our Story
            </p>
            <h1 className="font-serif text-display-xl text-charcoal">
              About GoldieGrace
            </h1>
            <p className="mt-4 text-body-lg text-charcoal/70">
              Redefining beauty consultations for the modern woman who values elegance, expertise, and convenience.
            </p>
          </FadeUp>
        </Container>
      </section>

      {/* Story Section */}
      <section className="py-20 sm:py-32 bg-stone">
        <Container>
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <FadeUp>
              <div className="relative">
                <div className="aspect-[4/5] rounded-luxury overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&h=750&fit=crop"
                    alt="Founder of GoldieGrace"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={150}>
              <div>
                <p className="font-sans text-caption uppercase tracking-widest text-gold mb-4">
                  The Vision
                </p>
                <h2 className="font-serif text-display-md text-charcoal mb-6">
                  Beauty Should Be Personal, Not Generic
                </h2>
                <div className="space-y-4 text-body text-charcoal/70">
                  <p>
                    GoldieGrace was born from a simple belief: every woman deserves access to professional
                    beauty guidance that celebrates her unique features and fits her lifestyle.
                  </p>
                  <p>
                    We saw an industry filled with one-size-fits-all tutorials and impersonal advice.
                    We knew there had to be a better way—a way to bring the luxury of a personal makeup
                    artist directly to women everywhere.
                  </p>
                  <p>
                    Today, GoldieGrace connects discerning women with top-tier makeup artists through
                    intimate video consultations. Using the products you already own and love, our
                    artists teach you techniques tailored specifically to your features, preferences,
                    and goals.
                  </p>
                </div>
                <Divider className="my-8" />
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center">
                    <span className="font-serif text-2xl text-gold">G</span>
                  </div>
                  <div>
                    <p className="font-serif text-lg text-charcoal">Grace Chen</p>
                    <p className="text-body-sm text-charcoal/60">Founder & Creative Director</p>
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>
        </Container>
      </section>

      {/* Mission & Values */}
      <section className="py-20 sm:py-32 bg-cream">
        <Container>
          <FadeUp className="text-center mb-10 sm:mb-16">
            <p className="font-sans text-caption uppercase tracking-widest text-gold mb-4">
              What We Stand For
            </p>
            <h2 className="font-serif text-display-md text-charcoal">
              Our Mission & Values
            </h2>
          </FadeUp>

          <div className="grid md:grid-cols-3 gap-8">
            <FadeUp delay={0}>
              <Card className="text-center h-full" padding="lg">
                <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center border-2 border-gold rounded-full">
                  <svg className="w-10 h-10 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                </div>
                <h3 className="font-serif text-display-sm text-charcoal mb-3">Empower</h3>
                <p className="text-body text-charcoal/70">
                  We believe in empowering women with skills and confidence that last far beyond a single session.
                  Our goal is to help you become your own best makeup artist.
                </p>
              </Card>
            </FadeUp>

            <FadeUp delay={100}>
              <Card className="text-center h-full" padding="lg">
                <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center border-2 border-gold rounded-full">
                  <svg className="w-10 h-10 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="font-serif text-display-sm text-charcoal mb-3">Educate</h3>
                <p className="text-body text-charcoal/70">
                  Every session is a learning experience. We focus on teaching techniques you can
                  recreate again and again, not just creating a look for one day.
                </p>
              </Card>
            </FadeUp>

            <FadeUp delay={200}>
              <Card className="text-center h-full" padding="lg">
                <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center border-2 border-gold rounded-full">
                  <svg className="w-10 h-10 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="font-serif text-display-sm text-charcoal mb-3">Elevate</h3>
                <p className="text-body text-charcoal/70">
                  We elevate everyday beauty routines into moments of self-care and confidence.
                  Looking your best shouldn&apos;t be reserved for special occasions.
                </p>
              </Card>
            </FadeUp>
          </div>
        </Container>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 sm:py-32 bg-stone">
        <Container>
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <FadeUp>
              <div>
                <p className="font-sans text-caption uppercase tracking-widest text-gold mb-4">
                  The GoldieGrace Difference
                </p>
                <h2 className="font-serif text-display-md text-charcoal mb-8">
                  Why Choose Us
                </h2>
                <div className="space-y-6">
                  {[
                    {
                      title: 'Curated Artist Network',
                      description: 'Every artist in our network is hand-selected for their expertise, teaching ability, and passion for empowering clients.',
                    },
                    {
                      title: 'Personalized Approach',
                      description: 'No two faces are alike. Our consultations are tailored to your unique features, skin type, and personal style preferences.',
                    },
                    {
                      title: 'Use What You Own',
                      description: 'Learn to maximize your existing makeup collection. No pressure to buy new products—just expert guidance.',
                    },
                    {
                      title: 'Flexible Scheduling',
                      description: 'Book sessions that fit your schedule. Early morning before work or late evening—we&apos;re here when you need us.',
                    },
                  ].map((item, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-gold/10 rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-gold" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-serif text-lg text-charcoal mb-1">{item.title}</h3>
                        <p className="text-body-sm text-charcoal/70">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-10">
                  <Button href="/services" variant="outline" size="lg">
                    View Our Services
                  </Button>
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={150}>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="aspect-square rounded-luxury overflow-hidden">
                    <Image
                      src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300&h=300&fit=crop"
                      alt="Makeup session"
                      width={300}
                      height={300}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <div className="aspect-[4/5] rounded-luxury overflow-hidden">
                    <Image
                      src="https://images.unsplash.com/photo-1503236823255-94609f598e71?w=300&h=375&fit=crop"
                      alt="Luxury cosmetics"
                      width={300}
                      height={375}
                      className="object-cover w-full h-full"
                    />
                  </div>
                </div>
                <div className="space-y-4 pt-4 sm:pt-8">
                  <div className="aspect-[4/5] rounded-luxury overflow-hidden">
                    <Image
                      src="https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=300&h=375&fit=crop"
                      alt="Beauty consultation"
                      width={300}
                      height={375}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <div className="aspect-square rounded-luxury overflow-hidden">
                    <Image
                      src="https://images.unsplash.com/photo-1597225244660-1cd128c64284?w=300&h=300&fit=crop"
                      alt="Gold accessories"
                      width={300}
                      height={300}
                      className="object-cover w-full h-full"
                    />
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-20 sm:py-32 bg-charcoal relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1920&h=600&fit=crop"
            alt=""
            fill
            className="object-cover"
          />
        </div>
        <Container className="relative z-10">
          <FadeUp className="text-center max-w-2xl mx-auto">
            <h2 className="font-serif text-display-lg text-white">
              Ready to Begin Your Journey?
            </h2>
            <p className="mt-4 text-body-lg text-white/70">
              Join thousands of women who have discovered their beauty potential with GoldieGrace.
            </p>
            <div className="mt-8">
              <Button href="/contact" variant="primary" size="lg">
                Book Your Session
              </Button>
            </div>
          </FadeUp>
        </Container>
      </section>
    </>
  )
}
