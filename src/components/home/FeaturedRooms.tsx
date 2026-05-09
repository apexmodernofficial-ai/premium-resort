import Link from 'next/link'
import { Users } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import type { Room } from '@/lib/types'
import { formatCurrency, ROOM_TYPE_LABELS } from '@/lib/utils'

export default async function FeaturedRooms() {
  const supabase = await createClient()

  const { data: rooms } = await supabase
    .from('rooms')
    .select('*')
    .eq('featured', true)
    .eq('status', 'available')
    .limit(3)
    .returns<Room[]>()

  if (!rooms || rooms.length === 0) {
    return null
  }

  return (
    <section className="py-24 bg-stone-50">
      <div className="container-wide">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold tracking-wide uppercase text-sm mb-3">
            Luxurious Accommodations
          </p>
          <h2 className="section-heading">Our Signature Villas</h2>
          <p className="section-subheading mx-auto">
            Each villa is a sanctuary of elegance, designed to blend seamlessly with
            the natural beauty of the Maldives.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <Link
              key={room.id}
              href={`/rooms/${room.slug}`}
              className="card group"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={room.image_urls?.[0] || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80'}
                  alt={room.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-overlay">
                  <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-medium">
                    {ROOM_TYPE_LABELS[room.type] || room.type}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                  {room.name}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-4">
                  {room.short_description || room.description.slice(0, 120) + '...'}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-3 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <Users size={15} />
                      {room.max_guests}
                    </span>
                    {room.size_sqm && (
                      <span>{room.size_sqm} m&sup2;</span>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-400">per night</p>
                    <p className="text-xl font-bold text-primary">
                      {formatCurrency(room.price_per_night)}
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/rooms" className="btn-primary">
            View All Accommodations
          </Link>
        </div>
      </div>
    </section>
  )
}
