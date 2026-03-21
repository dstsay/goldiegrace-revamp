import Image from 'next/image'
import { Button, Container, Card } from '@/components/ui'

export const metadata = {
  title: 'Contact | GoldieGrace',
  description: 'Book your private makeup consultation or get in touch with our team. We\'re here to help you elevate your beauty routine.',
}

export default function ContactPage() {
  return (
    <>
      {/* Page Header */}
      <section className="pt-24 sm:pt-32 pb-10 sm:pb-16 bg-cream">
        <Container>
          <div className="text-center max-w-2xl mx-auto">
            <p className="font-sans text-caption uppercase tracking-widest text-gold mb-4">
              Get in Touch
            </p>
            <h1 className="font-serif text-display-xl text-charcoal">
              Book Your Session
            </h1>
            <p className="mt-4 text-body-lg text-charcoal/70">
              Ready to elevate your beauty routine? Fill out the form below and we&apos;ll help you
              find the perfect session.
            </p>
          </div>
        </Container>
      </section>

      {/* Contact Form Section */}
      <section className="py-12 sm:py-20 bg-white">
        <Container>
          <div className="grid lg:grid-cols-3 gap-10 lg:gap-16">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card padding="lg">
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* First Name */}
                    <div>
                      <label htmlFor="firstName" className="block text-body-sm font-medium text-charcoal mb-2">
                        First Name
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        className="w-full px-4 py-3 border border-gold/20 rounded-luxury focus:outline-none focus:border-gold transition-colors bg-cream/50"
                        placeholder="Your first name"
                      />
                    </div>

                    {/* Last Name */}
                    <div>
                      <label htmlFor="lastName" className="block text-body-sm font-medium text-charcoal mb-2">
                        Last Name
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        className="w-full px-4 py-3 border border-gold/20 rounded-luxury focus:outline-none focus:border-gold transition-colors bg-cream/50"
                        placeholder="Your last name"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-body-sm font-medium text-charcoal mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="w-full px-4 py-3 border border-gold/20 rounded-luxury focus:outline-none focus:border-gold transition-colors bg-cream/50"
                      placeholder="your@email.com"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className="block text-body-sm font-medium text-charcoal mb-2">
                      Phone Number <span className="text-charcoal/50">(Optional)</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className="w-full px-4 py-3 border border-gold/20 rounded-luxury focus:outline-none focus:border-gold transition-colors bg-cream/50"
                      placeholder="(555) 123-4567"
                    />
                  </div>

                  {/* Service Interest */}
                  <div>
                    <label htmlFor="service" className="block text-body-sm font-medium text-charcoal mb-2">
                      Service Interest
                    </label>
                    <select
                      id="service"
                      name="service"
                      className="w-full px-4 py-3 border border-gold/20 rounded-luxury focus:outline-none focus:border-gold transition-colors bg-cream/50 text-charcoal"
                    >
                      <option value="">Select a service...</option>
                      <option value="classic">Classic (30 minutes) - $99</option>
                      <option value="signature">Signature (60 minutes) - $199</option>
                      <option value="elite">Elite (90 minutes) - $349</option>
                      <option value="gift">Gift Card</option>
                      <option value="other">Other Inquiry</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-body-sm font-medium text-charcoal mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      className="w-full px-4 py-3 border border-gold/20 rounded-luxury focus:outline-none focus:border-gold transition-colors bg-cream/50 resize-none"
                      placeholder="Tell us about your beauty goals, any upcoming events, or questions you have..."
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4">
                    <Button type="submit" variant="primary" size="lg" className="w-full md:w-auto">
                      Send Message
                    </Button>
                  </div>
                </form>
              </Card>
            </div>

            {/* Contact Info Sidebar */}
            <div className="space-y-8">
              {/* Contact Details */}
              <Card padding="lg">
                <h3 className="font-serif text-display-sm text-charcoal mb-6">
                  Contact Information
                </h3>

                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-gold/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-body-sm font-medium text-charcoal">Email</p>
                      <a href="mailto:hello@goldiegrace.com" className="text-body-sm text-gold [@media(hover:hover)]:hover:underline">
                        hello@goldiegrace.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-gold/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-gold" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-body-sm font-medium text-charcoal">Instagram</p>
                      <a href="#" className="text-body-sm text-gold [@media(hover:hover)]:hover:underline">
                        @goldiegrace
                      </a>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Hours */}
              <Card padding="lg">
                <h3 className="font-serif text-display-sm text-charcoal mb-6">
                  Consultation Hours
                </h3>

                <div className="space-y-3 text-body-sm">
                  <div className="flex justify-between">
                    <span className="text-charcoal/70">Monday - Friday</span>
                    <span className="text-charcoal font-medium">9:00 AM - 7:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-charcoal/70">Saturday</span>
                    <span className="text-charcoal font-medium">10:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-charcoal/70">Sunday</span>
                    <span className="text-charcoal font-medium">By Appointment</span>
                  </div>
                </div>

                <p className="mt-4 text-caption text-charcoal/50">
                  All times shown in Eastern Time (ET)
                </p>
              </Card>

              {/* Decorative Image */}
              <div className="relative aspect-square rounded-luxury overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop"
                  alt="Luxury beauty products"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="font-serif text-lg text-white">
                    Your beauty journey starts here
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Map/Location Banner (Decorative) */}
      <section className="py-12 sm:py-20 bg-cream">
        <Container>
          <div className="text-center max-w-2xl mx-auto">
            <p className="font-sans text-caption uppercase tracking-widest text-gold mb-4">
              Virtual Consultations
            </p>
            <h2 className="font-serif text-display-md text-charcoal">
              Available Worldwide
            </h2>
            <p className="mt-4 text-body-lg text-charcoal/70">
              No matter where you are, our expert artists are ready to connect with you
              through high-quality video consultations. All you need is an internet connection
              and your makeup collection.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4 sm:gap-8">
              <div className="text-center">
                <p className="font-serif text-display-md text-gold">50+</p>
                <p className="text-body-sm text-charcoal/70">Countries Served</p>
              </div>
              <div className="text-center">
                <p className="font-serif text-display-md text-gold">5000+</p>
                <p className="text-body-sm text-charcoal/70">Happy Clients</p>
              </div>
              <div className="text-center">
                <p className="font-serif text-display-md text-gold">4.9</p>
                <p className="text-body-sm text-charcoal/70">Average Rating</p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
