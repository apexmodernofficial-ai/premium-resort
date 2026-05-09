import Hero from '@/components/home/Hero'
import FeaturedRooms from '@/components/home/FeaturedRooms'
import AmenitiesPreview from '@/components/home/AmenitiesPreview'
import GalleryTeaser from '@/components/home/GalleryTeaser'
import Link from 'next/link'
import { Shield, Clock, Award, Heart } from 'lucide-react'

const trustBadges = [
  { icon: Award, label: '5-Star Rated', sublabel: 'Luxury Resort' },
  { icon: Shield, label: 'Best Rate', sublabel: 'Guaranteed' },
  { icon: Clock, label: '24/7 Butler', sublabel: 'Service' },
  { icon: Heart, label: '10,000+', sublabel: 'Happy Guests' },
]

export default function Home() {
  return (
    <>
      <Hero />

      <div className="bg-primary-dark">
        <div className="container-wide py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {trustBadges.map((badge) => (
              <div
                key={badge.label}
                className="flex items-center gap-4 justify-center md:justify-start"
              >
                <badge.icon size={36} className="text-primary-light" />
                <div>
                  <p className="text-white font-semibold">{badge.label}</p>
                  <p className="text-primary-light/80 text-sm">
                    {badge.sublabel}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <FeaturedRooms />
      <AmenitiesPreview />
      <GalleryTeaser />

      <section className="py-24 bg-gradient-resort text-white text-center">
        <div className="container-wide max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Experience Paradise?
          </h2>
          <p className="text-xl text-white/80 mb-10">
            Your overwater villa awaits. Book now and receive a complimentary sunset
            catamaran cruise with every 5-night stay.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/rooms" className="inline-flex items-center justify-center px-10 py-4 rounded-full bg-white text-primary font-semibold text-lg hover:bg-white/90 transition-colors shadow-xl">
              Book Your Stay
            </Link>
            <Link href="/contact" className="inline-flex items-center justify-center px-10 py-4 rounded-full border-2 border-white/50 text-white font-semibold text-lg hover:bg-white/10 transition-colors">
              Contact Concierge
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
