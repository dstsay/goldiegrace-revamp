import Image from 'next/image'
import { Button, Container, Divider, Card } from '@/components/ui'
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
      {/* Hero Section */}
      <section className="relative min-h-screen bg-cream">
        <div className="grid lg:grid-cols-2 min-h-screen">

          {/* Left — Content */}
          <div className="flex flex-col justify-center px-6 sm:px-8 md:px-12 lg:px-20 pt-28 pb-16 sm:pt-32 lg:pt-44 lg:pb-12 order-2 lg:order-1">
            <h1 className="font-display text-display-xl md:text-display-2xl text-charcoal leading-tight animate-fade-up motion-reduce:animate-none tracking-wide font-light">
              <span className="uppercase tracking-[0.2em]">Refined Beauty</span>
              <br />
              <span className="block mt-4 text-gold/80 text-[0.4em] uppercase tracking-[0.3em] font-normal">
                For the Modern Woman
              </span>
            </h1>

            <p
              className="mt-8 md:mt-10 text-body-lg text-charcoal/70 max-w-lg animate-fade-up motion-reduce:animate-none leading-relaxed"
              style={{ animationDelay: '150ms' }}
            >
              Experience personalized, one-on-one video consultations with professional makeup artists.
              Learn expert techniques from the comfort of your own vanity.
            </p>

            <div
              className="mt-8 md:mt-10 flex flex-col sm:flex-row gap-4 sm:gap-5 animate-fade-up motion-reduce:animate-none"
              style={{ animationDelay: '300ms' }}
            >
              <Button href="/contact" variant="primary" size="lg">
                Book a Session
              </Button>
              <Button href="/services" variant="outline" size="lg">
                Learn More
              </Button>
            </div>

            {/* Tagline */}
            <div className="mt-12 md:mt-16 pt-8 border-t border-gold/20">
              <p className="font-sans text-sm uppercase tracking-[0.35em] text-charcoal/50">
                Elevated. Elegant. Empowered.
              </p>
            </div>
          </div>

          {/* Right — Hero Image */}
          <div className="relative order-1 lg:order-2 min-h-[40vh] sm:min-h-[50vh] lg:min-h-screen">
            <Image
              src="/hero-collage.jpg"
              alt="GoldieGrace — luxury beauty and lifestyle"
              fill
              sizes={IMAGE_SIZES.CONTENT_PRIMARY}
              className="object-cover object-top"
              priority
            />
          </div>
        </div>

        {/* Scroll Indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce motion-reduce:animate-none z-10"
          aria-hidden="true"
        >
          <svg className="w-6 h-6 text-charcoal/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 md:py-20 bg-white">
        <Container>
          <div className="text-center mb-10 md:mb-12">
            <p className="font-sans text-caption uppercase tracking-widest text-gold mb-4">
              How We Help
            </p>
            <h2 className="font-serif text-display-md text-charcoal">
              The GoldieGrace Experience
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {/* Service Card 1 */}
            <Card className="text-center">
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

            {/* Service Card 2 */}
            <Card className="text-center">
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

            {/* Service Card 3 — centered when in 2-col layout */}
            <Card className="text-center sm:col-span-2 lg:col-span-1">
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
          </div>

          <div className="text-center mt-10 md:mt-12">
            <Button href="/services" variant="outline" size="lg">
              Explore Services
            </Button>
          </div>
        </Container>
      </section>

      {/* Gallery Section */}
      <section className="py-16 md:py-20 bg-cream">
        <Container>
          <div className="text-center mb-10 md:mb-12">
            <p className="font-sans text-caption uppercase tracking-widest text-gold mb-4">
              Luxury Lifestyle
            </p>
            <h2 className="font-serif text-display-md text-charcoal">
              A Glimpse of Elegance
            </h2>
          </div>

          {/* Masonry Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            <div className="space-y-3 md:space-y-4">
              <div className="relative aspect-[3/4] rounded-luxury overflow-hidden group">
                <Image
                  src="/gallery/elegant-woman.png"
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
            </div>
            <div className="space-y-3 md:space-y-4 pt-6 md:pt-8">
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
            </div>
            <div className="space-y-3 md:space-y-4">
              <div className="relative aspect-[3/4] rounded-luxury overflow-hidden group">
                <Image
                  src="/gallery/professional-woman.png"
                  alt="Professional woman in cream blazer"
                  fill
                   sizes={IMAGE_SIZES.GALLERY_GRID}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="relative aspect-square rounded-luxury overflow-hidden group">
                <Image
                  src="/gallery/makeup-application.png"
                  alt="Makeup application close-up"
                  fill
                   sizes={IMAGE_SIZES.GALLERY_GRID}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
            <div className="space-y-3 md:space-y-4 pt-6 md:pt-8">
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
            </div>
          </div>
        </Container>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-20 bg-white">
        <Container size="narrow">
          <div className="text-center mb-10 md:mb-12">
            <p className="font-sans text-caption uppercase tracking-widest text-gold mb-4">
              Client Stories
            </p>
            <h2 className="font-serif text-display-md text-charcoal">
              What Our Clients Say
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
            {testimonials.slice(0, 2).map((testimonial) => (
              <Card key={testimonial.id} className="relative" padding="lg">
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

                {/* Gold Accent */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-gold/0 via-gold to-gold/0"
                  aria-hidden="true"
                />
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-champagne via-cream to-champagne-light relative overflow-hidden">
        {/* Decorative Elements */}
        <div
          className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full -translate-y-1/2 translate-x-1/2"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 rounded-full translate-y-1/2 -translate-x-1/2"
          aria-hidden="true"
        />

        <Container className="relative z-10">
          <div className="text-center max-w-2xl mx-auto">
            <p className="font-sans text-caption uppercase tracking-widest text-gold mb-4">
              Begin Your Journey
            </p>
            <h2 className="font-serif text-display-lg text-charcoal">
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
          </div>
        </Container>
      </section>
    </>
  )
}
