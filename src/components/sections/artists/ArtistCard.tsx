import Image from 'next/image'

interface ArtistCardProps {
  name: string
  specialty: string
  bio: string
  image: string
  instagram: string
}

export function ArtistCard({ name, specialty, bio, image, instagram }: ArtistCardProps) {
  return (
    <div className="group relative aspect-[3/4] overflow-hidden">
      <Image
        src={image}
        alt={name}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover transition-all duration-700 [@media(hover:hover)]:group-hover:scale-105"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/25 to-transparent opacity-90 transition-opacity duration-500 [@media(hover:hover)]:group-hover:opacity-100"
        aria-hidden="true"
      />
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <p className="font-sans text-xs uppercase tracking-[0.18em] text-white/60 mb-1">
          {specialty}
        </p>
        <h3 className="font-serif text-display-sm text-white">
          {name}
        </h3>
        <div className="overflow-hidden">
          <div className="
            translate-y-full opacity-0
            [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100
            [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100
            transition-[transform,opacity] duration-500 ease-out
          ">
            <div className="h-px bg-gold mt-3 mb-3" aria-hidden="true" />
            <p className="text-body-sm text-white/75 leading-relaxed">{bio}</p>
            <p className="text-caption text-white/40 mt-2">{instagram}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
