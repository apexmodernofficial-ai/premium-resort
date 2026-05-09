import { Suspense } from 'react'
import Link from 'next/link'
import { Users } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import type { Room } from '@/lib/types'
import { formatCurrency, ROOM_TYPE_LABELS } from '@/lib/utils'
import RoomFilters from '@/components/rooms/RoomFilters'

interface Props {
  searchParams: Promise<{ type?: string; guests?: string }>
}

export default async function RoomsPage({ searchParams }: Props) {
  const params = await searchParams
  const supabase = await createClient()

  let query = supabase
    .from('rooms')
    .select('*')
    .eq('status', 'available')
    .order('price_per_night', { ascending: true })

  if (params.type) {
    query = query.eq('type', params.type)
  }
  if (params.guests) {
    query = query.gte('max_guests', parseInt(params.guests))
  }

  const { data: rooms } = await query.returns<Room[]>()

  return (
    <>
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1920&q=80)',
          }}
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Rooms &amp; Villas
          </h1>
          <p className="text-lg text-white/70 max-w-lg mx-auto">
            Choose your perfect sanctuary — from overwater villas to garden bungalows,
            every room is a masterpiece of tropical luxury.
          </p>
        </div>
      </section>

      <section className="py-16 bg-stone-50">
        <div className="container-wide">
          <Suspense>
            <RoomFilters />
          </Suspense>

          {rooms && rooms.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
              {rooms.map((room) => (
                <Link
                  key={room.id}
                  href={`/rooms/${room.slug}`}
                  className="card group"
                >
                  <div className="relative h-64 overflow-hidden">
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
                    <h2 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                      {room.name}
                    </h2>
                    <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-4">
                      {room.short_description || room.description.slice(0, 120) + '...'}
                    </p>

                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                      <span className="flex items-center gap-1">
                        <Users size={15} />
                        Up to {room.max_guests} guests
                      </span>
                      {room.size_sqm && (
                        <span>{room.size_sqm} m&sup2;</span>
                      )}
                    </div>

                    {room.amenities && room.amenities.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {room.amenities.slice(0, 3).map((a) => (
                          <span
                            key={a}
                            className="px-2 py-0.5 bg-stone-100 rounded-md text-xs text-gray-500"
                          >
                            {a}
                          </span>
                        ))}
                        {room.amenities.length > 3 && (
                          <span className="px-2 py-0.5 text-xs text-gray-400">
                            +{room.amenities.length - 3} more
                          </span>
                        )}
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div>
                        <p className="text-sm text-gray-400">per night</p>
                        <p className="text-xl font-bold text-primary">
                          {formatCurrency(room.price_per_night)}
                        </p>
                      </div>
                      <span className="text-sm text-primary font-medium group-hover:underline">
                        View Details &rarr;
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 mt-10">
              <p className="text-gray-500 text-lg">
                No rooms match your filters.
              </p>
              <p className="text-gray-400 mt-2">
                Try adjusting your criteria or clear all filters.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
