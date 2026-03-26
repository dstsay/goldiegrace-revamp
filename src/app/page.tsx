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

        <ParallaxHero
          src="/goldie-grace-makeup-models-3N3A0264.jpg"
          mobileSrc="/gallery/goldie-grace-3N3A0234.jpg"
          alt="Goldie Grace — luxury beauty and lifestyle"
        />

        <div className="absolute inset-0 bg-charcoal/25" aria-hidden="true" />

        <div className="relative z-10 flex flex-col justify-center items-center min-h-screen px-6 sm:px-10 lg:px-20 text-center">
          <div className="max-w-4xl">
            <SplitHeading
              lines={['Meet Your', 'Beauty Mentor']}
              className="font-elegant text-7xl sm:text-8xl lg:text-[108px] text-white leading-none font-normal tracking-tight"
            />
            <p className="font-sans text-sm uppercase tracking-[0.25em] text-white/90 mb-8 font-medium">
              Personal. Refined. Designed for you
            </p>
            <p className="mt-8 text-body-lg text-white/70 max-w-md mx-auto leading-relaxed">
            Let me show you something different. Instead of figuring it out alone, you're guided live, face to face by someone who actually sees you.</p>
            <div className="mt-10 flex flex-col sm:flex-row gap-6 justify-center">
              <Button href="/contact" variant="primary" size="lg">
                Discover Your Mentor
              </Button>
              <Button href="/artist" variant="ghost" size="lg" className="[@media(hover:hover)]:hover:!text-white after:!bg-white text-white/80">
                Browse Our Artist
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

      {/* Why It Works — A Better Way */}
      <section className="py-20 lg:py-32 bg-champagne">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

            <FadeUp className="order-2 lg:order-1">
              <div className="relative">
                <div className="relative aspect-[4/5] rounded-luxury overflow-hidden">
                  <Image
                    src="/gallery/makeup-application.png"
                    alt="Woman applying makeup confidently"
                    fill
                    sizes={IMAGE_SIZES.CONTENT_PRIMARY}
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-champagne/10 to-transparent" />
                </div>
                <div className="absolute -bottom-5 -right-5 bg-white border border-taupe px-5 py-4 shadow-lg">
                  <p className="font-sans text-caption uppercase tracking-widest text-burgundy mb-1">Designed for you</p>
                  <p className="font-serif text-heading-lg text-charcoal">Personal · Refined</p>
                </div>
                <div className="absolute -top-4 -left-4 w-20 h-20 border border-gold/20" aria-hidden="true" />
              </div>
            </FadeUp>

            <FadeUp delay={150} className="order-1 lg:order-2">
              <p className="font-sans text-caption uppercase tracking-widest text-burgundy mb-4">
                Why It Works
              </p>
              <h2 className="font-elegant text-display-lg text-charcoal mb-3">
                A Better Way
              </h2>
              <p className="text-body-lg text-charcoal/60 mb-8">
                Because your routine should feel effortless
              </p>
              <div className="space-y-4 text-charcoal/70 leading-relaxed">
                <p className="font-serif text-display-sm text-charcoal/90 italic">
                  You don&rsquo;t need more products.<br />
                  You don&rsquo;t need more tutorials.
                </p>
                <p className="font-sans text-heading-xl text-gold font-medium tracking-wide">
                  You need the right guidance.
                </p>
                <p className="text-body">
                  This platform connects you with a personal mentor who helps you refine your technique using what you already own.
                </p>
                <p className="text-body">
                  It&rsquo;s simple, personal, and it changes everything.
                </p>
              </div>
              <div className="my-8 h-px w-16 bg-gold/40" />
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <Button href="/contact" variant="primary" size="lg">
                  See Your Possibilities
                </Button>
                <p className="font-sans text-caption uppercase tracking-widest text-dark_taupe">
                  Thoughtful guidance, designed around you
                </p>
              </div>
            </FadeUp>

          </div>
        </Container>
      </section>

      {/* Services Overview */}
      <section className="py-20 lg:py-32 bg-stone">
        <Container>
          <FadeUp className="text-center mb-10 md:mb-12">
            <p className="font-sans text-caption uppercase tracking-widest text-burgundy mb-4">
              What You Get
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
              Explore Your Experience
            </Button>
          </FadeUp>
        </Container>
      </section>

      {/* How It Works — Here's The Flow */}
      <section className="py-20 lg:py-32 bg-cream">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <FadeUp>
              <p className="font-sans text-caption uppercase tracking-widest text-burgundy mb-4">
                Simple Steps
              </p>
              <h2 className="font-elegant text-display-lg text-charcoal mb-3">
                Here&rsquo;s The Flow
              </h2>
              <p className="text-body-lg text-charcoal/60 mb-12">
                Simple steps to something more refined
              </p>
              <ol className="space-y-8">
                {[
                  { n: '01', label: 'Share a little about you' },
                  { n: '02', label: 'Get thoughtfully matched' },
                  { n: '03', label: 'Connect face to face' },
                ].map(({ n, label }) => (
                  <li key={n} className="flex items-start gap-6 group">
                    <span className="flex-shrink-0 w-10 h-10 flex items-center justify-center border border-gold/40 text-gold font-sans text-caption tracking-widest group-hover:bg-gold group-hover:text-white transition-colors duration-300">
                      {n}
                    </span>
                    <span className="font-serif text-heading-xl text-charcoal pt-1.5">
                      {label}
                    </span>
                  </li>
                ))}
              </ol>

              <p className="mt-10 text-body text-charcoal/60 italic border-l-2 border-gold/40 pl-4">
                It&rsquo;s guidance that finally feels like it was made for you.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <Button href="/contact" variant="secondary" size="lg">
                  Start Your Journey
                </Button>
                <p className="font-sans text-caption uppercase tracking-widest text-dark_taupe">
                  Simple, seamless, personalized
                </p>
              </div>
            </FadeUp>

            <FadeUp delay={150}>
              <div className="relative mx-auto max-w-[300px] lg:max-w-none">
                {/* Phone shell */}
                <div className="bg-charcoal rounded-[2rem] p-3.5 shadow-2xl">
                  <div className="bg-stone rounded-[1.5rem] overflow-hidden">
                    <div className="bg-champagne px-5 py-3 flex justify-between items-center">
                      <span className="font-sans text-caption text-charcoal/50 tracking-widest uppercase">Goldie Grace</span>
                      <div className="flex gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-gold/60" />
                        <div className="w-1.5 h-1.5 rounded-full bg-gold/40" />
                        <div className="w-1.5 h-1.5 rounded-full bg-gold/20" />
                      </div>
                    </div>

                    <div className="px-5 py-6 space-y-5">
                      <p className="font-sans text-caption uppercase tracking-widest text-burgundy text-center">Your Journey</p>

                      <div className="relative">
                        <div className="absolute left-4 top-8 bottom-8 w-px bg-taupe" aria-hidden="true" />
                        <ul className="space-y-5 relative">
                          {[
                            { n: 1, title: 'Share about you', sub: 'Skin, goals & style', done: true },
                            { n: 2, title: 'Get matched', sub: 'Curated for you', done: true },
                            { n: 3, title: 'Connect live', sub: 'Face-to-face session', done: false },
                          ].map(({ n, title, sub, done }) => (
                            <li key={n} className="flex items-start gap-4">
                              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-caption font-sans font-medium z-10 ${done ? 'bg-gold text-white' : 'bg-stone border-2 border-gold/40 text-gold'}`}>
                                {done ? (
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                  </svg>
                                ) : n}
                              </div>
                              <div className="pt-0.5">
                                <p className="font-sans text-body-sm font-medium text-charcoal">{title}</p>
                                <p className="font-sans text-caption text-charcoal/50">{sub}</p>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-gold text-white text-center py-2.5 rounded-luxury font-sans text-caption uppercase tracking-widest">
                        Begin Now
                      </div>
                      <div className="relative h-28 rounded-luxury overflow-hidden">
                        <Image
                          src="/gallery/goldie-grace-makeup-model-3N3A0285.jpg"
                          alt="Live beauty consultation session"
                          fill
                          sizes="280px"
                          className="object-cover object-top"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 to-transparent" />
                        <p className="absolute bottom-3 left-3 font-sans text-caption text-white/80 uppercase tracking-widest">
                          Live Session
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute -right-4 -bottom-4 w-24 h-24 border border-gold/20 -z-10" aria-hidden="true" />
                <div className="absolute -left-4 -top-4 w-16 h-16 border border-taupe/40 -z-10" aria-hidden="true" />
              </div>
            </FadeUp>

          </div>
        </Container>
      </section>

      {/* Gallery Section */}
      <section className="py-20 lg:py-32 bg-cream">
        <Container>
          <FadeUp className="text-center mb-10 md:mb-12">
            <p className="font-sans text-caption uppercase tracking-widest text-burgundy mb-4">
              Feel The Difference
            </p>
            <h2 className="font-elegant text-display-lg text-charcoal">
              What This Feels Like
            </h2>
            <p className="text-body-lg text-charcoal/60 mb-12">
              Confident. Clear. Completely your own
            </p>
          </FadeUp>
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
        <div className="m-5 text-center">
        <Button href="/artist" variant="primary" size="lg">
          Find Your Mentor
        </Button>
      </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 lg:py-32 bg-stone">
        <Container size="narrow">
          <FadeUp className="text-center mb-10 md:mb-12">
            <p className="font-sans text-caption uppercase tracking-widest text-burgundy mb-4">
              Client Love
            </p>
            <h2 className="font-elegant text-display-lg text-charcoal">
              Loved By Clients
            </h2>
            <p className="text-body-lg text-charcoal/60 mb-12">
              Real experiences from women like you
            </p>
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
              Get Started
            </p>
            <h2 className="font-elegant text-display-lg text-charcoal">
              Your personalized guidance starts here
            </h2>
            <p className="mt-4 text-body-lg text-charcoal/70">
              In less than a minute, you’ll be matched with a mentor who can guide you step by step in real time. This is where your routine becomes refined, elevated, and truly yours.
            </p>
            <div className="mt-8">
              <Button href="/contact" variant="primary" size="lg">
                Take The Quiz
              </Button>
            </div>
          </FadeUp>
        </Container>
      </section>
    </>
  )
}
