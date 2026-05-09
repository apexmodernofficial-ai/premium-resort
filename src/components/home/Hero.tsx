import Link from 'next/link'
import { ChevronDown, Star } from 'lucide-react'
import { RESORT_NAME, RESORT_TAGLINE } from '@/lib/utils'

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=1920&q=80)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-hero" />

      <div className="relative z-10 container-wide text-center text-white">
        <div className="flex justify-center mb-6">
          <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm rounded-full px-5 py-2 border border-white/20">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
            ))}
            <span className="text-sm ml-2 font-medium">5-Star Luxury Resort</span>
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-none mb-6">
          {RESORT_NAME}
        </h1>
        <p className="text-xl md:text-2xl text-white/80 font-light mb-10 max-w-xl mx-auto">
          {RESORT_TAGLINE}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/rooms" className="btn-primary text-lg px-10 py-4">
            Explore Our Villas
          </Link>
          <Link href="/gallery" className="btn-outline text-lg px-10 py-4">
            View Gallery
          </Link>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown size={32} className="text-white/60" />
      </div>
    </section>
  )
}
