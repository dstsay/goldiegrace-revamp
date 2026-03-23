import Image from 'next/image'
import { Button, Container, Card } from '@/components/ui'
import { FadeUp, ParallaxHero, SplitHeading } from '@/components/motion'
import { testimonials } from '@/data/testimonials'

export default function HomePage() {

  const IMAGE_SIZES = {
  CONTENT_PRIMARY: "(max-width: 1024px) 100vw, 50vw",
  GALLERY_GRID: "(max-width: 768px) 50vw, 25vw",
  HERO_FULL: "100vw",
  AVATAR_SMALL: "48px"
};

  return (
    <>
      {/* Hero Section — full-bleed */}
      <section className="relative min-h-screen overflow-hidden">
        {/* Parallax background image */}
        <ParallaxHero
          src="/goldie-grace-makeup-models-3N3A0264.jpg"
          mobileSrc="/gallery/goldie-grace-3N3A0234.jpg"
          alt="Goldie Grace — luxury beauty and lifestyle"
        />

        {/* Subtle dark overlay */}
        <div className="absolute inset-0 bg-charcoal/25" aria-hidden="true" />

        {/* Content — centered */}
        <div className="relative z-10 flex flex-col justify-center items-center min-h-screen px-6 sm:px-10 lg:px-20 text-center">
          <div className="max-w-4xl">
            <p className="font-sans text-xs uppercase tracking-[0.25em] text-white/60 mb-8">
              Luxury Beauty Concierge
            </p>
            <SplitHeading
              lines={['Refined', 'Beauty']}
              className="font-elegant text-7xl sm:text-8xl lg:text-[108px] text-white leading-none font-normal tracking-tight"
            />
            <p className="mt-8 text-body-lg text-white/70 max-w-md mx-auto leading-relaxed">
              Personalized video consultations with professional makeup artists.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-6 justify-center">
              <Button href="/contact" variant="primary" size="lg">
                Book a Session
              </Button>
              <Button href="/services" variant="ghost" size="lg">
                Learn More
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce motion-reduce:animate-none z-10"
          aria-hidden="true"
        >
          <svg className="w-6 h-6 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 lg:py-32 bg-stone">
        <Container>
          <FadeUp className="text-center mb-10 md:mb-12">
            <p className="font-sans text-caption uppercase tracking-widest text-burgundy mb-4">
              How We Help
            </p>
            <h2 className="font-elegant text-display-lg text-charcoal">
              The Goldie Grace Experience
            </h2>
          </FadeUp>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <FadeUp delay={0}>
              <Card className="text-center h-full">
                <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center bg-gold/10 rounded-full">
                  <svg className="w-8 h-8 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="font-serif text-display-sm text-charcoal mb-3">
                  Live Video Sessions
                </h3>
                <p className="text-body text-charcoal/70">
                  Connect face-to-face with your artist through high-quality video consultations from anywhere in the world.
                </p>
              </Card>
            </FadeUp>

            <FadeUp delay={100}>
              <Card className="text-center h-full">
                <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center bg-gold/10 rounded-full">
                  <svg className="w-8 h-8 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <h3 className="font-serif text-display-sm text-charcoal mb-3">
                  Personal Guidance
                </h3>
                <p className="text-body text-charcoal/70">
                  Receive tailored advice and step-by-step guidance specific to your features, style, and skill level.
                </p>
              </Card>
            </FadeUp>

            <FadeUp delay={200} className="sm:col-span-2 lg:col-span-1">
              <Card className="text-center h-full">
                <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center bg-gold/10 rounded-full">
                  <svg className="w-8 h-8 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                </div>
                <h3 className="font-serif text-display-sm text-charcoal mb-3">
                  Use Your Products
                </h3>
                <p className="text-body text-charcoal/70">
                  Learn to work with what you already own. Our artists help you maximize your existing makeup collection.
                </p>
              </Card>
            </FadeUp>
          </div>

          <FadeUp className="text-center mt-10 md:mt-12" delay={300}>
            <Button href="/services" variant="outline" size="lg">
              Explore Services
            </Button>
          </FadeUp>
        </Container>
      </section>

      {/* Gallery Section */}
      <section className="py-20 lg:py-32 bg-cream">
        <Container>
          <FadeUp className="text-center mb-10 md:mb-12">
            <p className="font-sans text-caption uppercase tracking-widest text-burgundy mb-4">
              Luxury Lifestyle
            </p>
            <h2 className="font-elegant text-display-lg text-charcoal">
              A Glimpse of Elegance
            </h2>
          </FadeUp>

          {/* Masonry Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            <FadeUp delay={0} className="space-y-3 md:space-y-4">
              <div className="relative aspect-[3/4] rounded-luxury overflow-hidden group">
                <Image
                  src="/gallery/goldie-grace-makeup-model-3N3A0285.jpg"
                  alt="Elegant woman applying makeup"
                  fill
                  sizes={IMAGE_SIZES.GALLERY_GRID}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="relative aspect-square rounded-luxury overflow-hidden group">
                <Image
                  src="/gallery/gold-products.png"
                  alt="Gold makeup products on marble"
                  fill
                 sizes={IMAGE_SIZES.GALLERY_GRID}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </FadeUp>
            <FadeUp delay={100} className="space-y-3 md:space-y-4 pt-6 md:pt-8">
              <div className="relative aspect-square rounded-luxury overflow-hidden group">
                <Image
                  src="/gallery/coffee-accessories.png"
                  alt="Coffee and gold accessories"
                  fill
                   sizes={IMAGE_SIZES.GALLERY_GRID}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="relative aspect-[3/4] rounded-luxury overflow-hidden group">
                <Image
                  src="/gallery/roses-perfume.png"
                  alt="White roses with luxury perfume"
                  fill
                   sizes={IMAGE_SIZES.GALLERY_GRID}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </FadeUp>
            <FadeUp delay={200} className="space-y-3 md:space-y-4">
              <div className="relative aspect-[3/4] rounded-luxury overflow-hidden group">
                <Image
                  src="/gallery/goldie-grace-3N3A0234.jpg"
                  alt="Professional woman in cream blazer"
                  fill
                   sizes={IMAGE_SIZES.GALLERY_GRID}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="relative aspect-square rounded-luxury overflow-hidden group">
                <Image
                  src="/gallery/goldie-grace-makeup-model3N3A0191.jpg"
                  alt="Makeup application close-up"
                  fill
                   sizes={IMAGE_SIZES.GALLERY_GRID}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </FadeUp>
            <FadeUp delay={300} className="space-y-3 md:space-y-4 pt-6 md:pt-8">
              <div className="relative aspect-square rounded-luxury overflow-hidden group">
                <Image
                  src="/gallery/luxury-handbag.png"
                  alt="Luxury handbag with gold accents"
                  fill
                  sizes={IMAGE_SIZES.GALLERY_GRID}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="relative aspect-[3/4] rounded-luxury overflow-hidden group">
                <Image
                  src="/gallery/beauty-flatlay.png"
                  alt="Beauty flatlay with gold lipstick"
                  fill
                  sizes={IMAGE_SIZES.GALLERY_GRID}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </FadeUp>
          </div>
        </Container>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 lg:py-32 bg-stone">
        <Container size="narrow">
          <FadeUp className="text-center mb-10 md:mb-12">
            <p className="font-sans text-caption uppercase tracking-widest text-burgundy mb-4">
              Client Stories
            </p>
            <h2 className="font-elegant text-display-lg text-charcoal">
              What Our Clients Say
            </h2>
          </FadeUp>

          <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
            {testimonials.slice(0, 2).map((testimonial, index) => (
              <FadeUp key={testimonial.id} delay={index * 150}>
                <Card className="relative h-full" padding="lg">
                  {/* Quote Icon */}
                  <div className="absolute -top-4 left-8" aria-hidden="true">
                    <span className="text-6xl font-serif text-gold/20">&ldquo;</span>
                  </div>

                  {/* Quote Text */}
                  <blockquote className="font-serif text-lg text-charcoal italic leading-relaxed pt-4">
                    {testimonial.quote}
                  </blockquote>

                  {/* Author */}
                  <div className="mt-6 flex items-center gap-4">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                      <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        fill
                        sizes={IMAGE_SIZES.AVATAR_SMALL}
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-sans font-medium text-charcoal">{testimonial.name}</p>
                      <p className="font-sans text-body-sm text-charcoal/60">{testimonial.title}</p>
                    </div>
                  </div>

                  {/* Accent line */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-px bg-taupe"
                    aria-hidden="true"
                  />
                </Card>
              </FadeUp>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-champagne">
        <Container>
          <FadeUp className="text-center max-w-2xl mx-auto">
            <p className="font-sans text-caption uppercase tracking-widest text-burgundy mb-4">
              Begin Your Journey
            </p>
            <h2 className="font-elegant text-display-lg text-charcoal">
              Ready to Elevate Your Beauty Routine?
            </h2>
            <p className="mt-4 text-body-lg text-charcoal/70">
              Book your private consultation today and discover the art of effortless elegance
              with guidance from our expert makeup artists.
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
