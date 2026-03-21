import Image from 'next/image'
import { Button, Container } from '@/components/ui'
import { artists } from '@/data/artists'

export const metadata = {
  title: 'Our Artists | GoldieGrace',
  description: 'Meet our curated team of professional makeup artists ready to guide you through your beauty journey.',
}

export default function ArtistsPage() {
  return (
    <>
      {/* Page Header */}
      <section className="pt-24 sm:pt-32 pb-10 sm:pb-16 bg-cream">
        <Container>
          <div className="text-center max-w-2xl mx-auto">
            <p className="font-sans text-caption uppercase tracking-widest text-gold mb-4">
              Meet Our Team
            </p>
            <h1 className="font-serif text-display-xl text-charcoal">
              Expert Makeup Artists
            </h1>
            <p className="mt-4 text-body-lg text-charcoal/70">
              Our hand-selected artists bring years of experience, passion, and expertise to every consultation.
              Find your perfect match.
            </p>
          </div>
        </Container>
      </section>

      {/* Artist Grid */}
      <section className="py-12 sm:py-20 bg-white">
        <Container>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {artists.map((artist) => (
              <div key={artist.id} className="group relative overflow-hidden rounded-luxury">
                {/* Image Container */}
                <div className="aspect-[3/4] overflow-hidden">
                  <Image
                    src={artist.image}
                    alt={artist.name}
                    fill
                    className="object-cover transition-transform duration-500 [@media(hover:hover)]:group-hover:scale-105"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent opacity-60 transition-opacity duration-400 [@media(hover:hover)]:group-hover:opacity-80" />
                </div>

                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <p className="text-caption uppercase tracking-widest text-gold mb-1">
                    {artist.specialty}
                  </p>
                  <h3 className="font-serif text-display-sm">
                    {artist.name}
                  </h3>
                  <p className="text-body-sm text-white/80 mt-2 transition-all duration-400 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:translate-y-4 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-hover:translate-y-0">
                    {artist.bio}
                  </p>
                  <p className="text-caption text-gold/80 mt-3 transition-opacity duration-400 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100">
                    {artist.instagram}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* What Makes Our Artists Special */}
      <section className="py-12 sm:py-20 bg-cream">
        <Container>
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Content */}
            <div>
              <p className="font-sans text-caption uppercase tracking-widest text-gold mb-4">
                The GoldieGrace Standard
              </p>
              <h2 className="font-serif text-display-md text-charcoal mb-6">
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

            {/* Image */}
            <div className="relative">
              <div className="aspect-square rounded-luxury overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=600&h=600&fit=crop"
                  alt="Professional makeup artist"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Decorative Frame */}
              <div className="absolute -bottom-4 -left-4 w-full h-full border-2 border-gold/30 rounded-luxury -z-10" />
            </div>
          </div>
        </Container>
      </section>

      {/* Join Our Team CTA */}
      <section className="py-12 sm:py-20 bg-charcoal relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=1920&h=600&fit=crop"
            alt=""
            fill
            className="object-cover"
          />
        </div>
        <Container className="relative z-10">
          <div className="text-center max-w-2xl mx-auto">
            <p className="font-sans text-caption uppercase tracking-widest text-gold mb-4">
              Join Our Team
            </p>
            <h2 className="font-serif text-display-lg text-white">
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
          </div>
        </Container>
      </section>

      {/* Book a Session CTA */}
      <section className="py-12 sm:py-20 bg-gradient-to-br from-champagne via-cream to-champagne-light">
        <Container>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-serif text-display-lg text-charcoal">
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
          </div>
        </Container>
      </section>
    </>
  )
}
