import Image from 'next/image'
import { Button, Container, FadeUp } from '@/components/ui'
import { artists } from '@/data/artists'

export const metadata = {
  title: 'Our Artists | GoldieGrace',
  description: 'Meet our curated team of professional makeup artists ready to guide you through your beauty journey.',
}

export default function ArtistsPage() {
  return (
    <>
      {/* Page Header */}
      <section className="pt-32 sm:pt-44 pb-16 sm:pb-24 bg-cream">
        <Container>
          <FadeUp className="text-center max-w-2xl mx-auto">
            <p className="font-sans text-caption uppercase tracking-widest text-burgundy mb-4">
              Meet Our Team
            </p>
            <h1 className="font-serif text-display-xl text-charcoal">
              Expert Makeup Artists
            </h1>
            <p className="mt-4 text-body-lg text-charcoal/70">
              Our hand-selected artists bring years of experience, passion, and expertise to every consultation.
              Find your perfect match.
            </p>
          </FadeUp>
        </Container>
      </section>

      {/* Artist Grid */}
      <section className="py-20 sm:py-32 bg-stone">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {artists.map((artist, index) => (
              <FadeUp key={artist.id} delay={Math.min(index, 5) * 100}>
                <div className="group relative aspect-[3/4] overflow-hidden">
                  {/* Image */}
                  <Image
                    src={artist.image}
                    alt={artist.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-all duration-700 [@media(hover:hover)]:group-hover:scale-105"
                  />

                  {/* Gradient overlay — always present, deepens on hover */}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/25 to-transparent transition-opacity duration-500 opacity-90 [@media(hover:hover)]:group-hover:opacity-100"
                    aria-hidden="true"
                  />

                  <div className="absolute bottom-0 left-0 right-0 p-6">

                    <p className="font-sans text-xs uppercase tracking-[0.18em] text-white/60 mb-1">
                      {artist.specialty}
                    </p>
                    <h3 className="font-serif text-display-sm text-white">
                      {artist.name}
                    </h3>

                    <div className="overflow-hidden">
                      <div className="
                        translate-y-full opacity-0
                        [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100
                        [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100
                        transition-[transform,opacity] duration-500 ease-out
                      ">
                        <div className="h-px bg-gold mt-3 mb-3" aria-hidden="true" />
                        <p className="text-body-sm text-white/75 leading-relaxed">
                          {artist.bio}
                        </p>
                        <p className="text-caption text-white/40 mt-2">
                          {artist.instagram}
                        </p>
                      </div>
                    </div>

                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </Container>
      </section>

      {/* What Makes Our Artists Special */}
      <section className="py-20 sm:py-32 bg-cream">
        <Container>
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Content */}
            <FadeUp>
              <div>
                <p className="font-sans text-caption uppercase tracking-widest text-burgundy mb-4">
                  The GoldieGrace Standard
                </p>
                <h2 className="font-elegant text-display-lg text-charcoal mb-6">
                  What Sets Our Artists Apart
                </h2>
                <div className="space-y-6">
                  {[
                    {
                      title: 'Vetted Professionals',
                      description: 'Every artist undergoes a rigorous selection process ensuring they meet our high standards of expertise and professionalism.',
                    },
                    {
                      title: 'Teaching Excellence',
                      description: 'Our artists are not just skilled—they\'re exceptional teachers who know how to communicate techniques clearly and patiently.',
                    },
                    {
                      title: 'Diverse Specialties',
                      description: 'From bridal to editorial, natural to bold—our team covers every style to match your unique preferences.',
                    },
                    {
                      title: 'Continuous Training',
                      description: 'Our artists stay current with the latest trends, techniques, and products through ongoing education.',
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
              </div>
            </FadeUp>

            {/* Image */}
            <FadeUp delay={150}>
              <div className="relative">
                <div className="aspect-square rounded-luxury overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=600&h=600&fit=crop"
                    alt="Professional makeup artist"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </FadeUp>
          </div>
        </Container>
      </section>

      {/* Join Our Team CTA */}
      <section className="py-20 sm:py-32 bg-charcoal relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="/gallery/goldie-grace-makeup-model-3N3A0285.jpg"
            alt=""
            fill
            className="object-cover"
          />
        </div>
        <Container className="relative z-10">
          <FadeUp className="text-center max-w-2xl mx-auto">
            <p className="font-sans text-caption uppercase tracking-widest text-gold mb-4">
              Join Our Team
            </p>
            <h2 className="font-elegant text-display-lg text-white">
              Are You a Professional Makeup Artist?
            </h2>
            <p className="mt-4 text-body-lg text-white/70">
              We&apos;re always looking for talented artists who share our passion for empowering
              women through beauty education. Join our growing team.
            </p>
            <div className="mt-8">
              <Button href="/contact" variant="primary" size="lg">
                Apply Now
              </Button>
            </div>
          </FadeUp>
        </Container>
      </section>

      {/* Book a Session CTA */}
      <section className="py-20 sm:py-32 bg-champagne">
        <Container>
          <FadeUp className="text-center max-w-2xl mx-auto">
            <h2 className="font-elegant text-display-lg text-charcoal">
              Ready to Meet Your Artist?
            </h2>
            <p className="mt-4 text-body-lg text-charcoal/70">
              Book your consultation today and we&apos;ll match you with the perfect artist
              based on your style preferences and goals.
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
