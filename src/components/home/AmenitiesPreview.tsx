import Link from 'next/link'
import { UtensilsCrossed, Sparkles, Waves, Anchor, Gem } from 'lucide-react'

const amenityHighlights = [
  {
    title: 'Horizon Fine Dining',
    description: 'Michelin-starred overwater restaurant with French-Polynesian fusion',
    icon: UtensilsCrossed,
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80',
  },
  {
    title: 'Azure Spa Sanctuary',
    description: 'Holistic wellness suspended over the lagoon with signature treatments',
    icon: Sparkles,
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80',
  },
  {
    title: 'Coral Reef Diving',
    description: 'PADI-certified dive centre exploring vibrant reefs and marine life',
    icon: Anchor,
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=80',
  },
  {
    title: 'Private Island Excursions',
    description: 'Seaplane to your own uninhabited island with gourmet picnic',
    icon: Gem,
    image: 'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=600&q=80',
  },
  {
    title: 'Lagoon Water Sports',
    description: 'Kayaks, jet skis, parasailing and more on crystal-clear waters',
    icon: Waves,
    image: 'https://images.unsplash.com/photo-1475506632778-09cfa49f2009?w=600&q=80',
  },
]

export default function AmenitiesPreview() {
  return (
    <section className="py-24">
      <div className="container-wide">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold tracking-wide uppercase text-sm mb-3">
            World-Class Experiences
          </p>
          <h2 className="section-heading">Amenities &amp; Services</h2>
          <p className="section-subheading mx-auto">
            From gourmet dining to underwater adventures, every moment at Azure Haven
            is crafted for the extraordinary.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {amenityHighlights.map((item) => (
            <div
              key={item.title}
              className="group relative h-80 rounded-2xl overflow-hidden"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-overlay" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <item.icon size={28} className="text-primary-light mb-3" />
                <h3 className="text-xl font-semibold text-white mb-1">
                  {item.title}
                </h3>
                <p className="text-white/70 text-sm">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/amenities" className="btn-primary">
            Discover All Amenities
          </Link>
        </div>
      </div>
    </section>
  )
}
