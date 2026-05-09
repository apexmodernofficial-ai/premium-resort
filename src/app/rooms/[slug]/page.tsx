import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronLeft, Users, Ruler, Bed } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import type { Room } from '@/lib/types'
import { ROOM_TYPE_LABELS } from '@/lib/utils'
import BookingForm from '@/components/rooms/BookingForm'

interface Props {
  params: Promise<{ slug: string }>
}

export default async function RoomDetailPage({ params }: Props) {
  const { slug } = await params
  const supabase = await createClient()

  const { data: room } = await supabase
    .from('rooms')
    .select('*')
    .eq('slug', slug)
    .single<Room>()

  if (!room) {
    notFound()
  }

  return (
    <>
      <section className="relative">
        <div className="grid grid-cols-1 md:grid-cols-2 h-[60vh] min-h-[500px]">
          <div className="relative overflow-hidden">
            <img
              src={room.image_urls?.[0] || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80'}
              alt={room.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-2 gap-1">
            {(room.image_urls?.slice(1, 5) || []).map((url, i) => (
              <div key={i} className="relative overflow-hidden">
                <img
                  src={url}
                  alt={`${room.name} ${i + 2}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
            {[...Array(4 - (room.image_urls?.length || 1))].map((_, i) => (
              <div key={`placeholder-${i}`} className="bg-stone-200" />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-wide">
          <Link
            href="/rooms"
            className="inline-flex items-center gap-1 text-gray-500 hover:text-primary transition-colors mb-8"
          >
            <ChevronLeft size={18} />
            Back to all rooms
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                {ROOM_TYPE_LABELS[room.type] || room.type}
              </span>

              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                {room.name}
              </h1>

              <div className="flex flex-wrap items-center gap-6 mb-8 pb-8 border-b border-gray-200">
                <div className="flex items-center gap-2 text-gray-600">
                  <Users size={18} />
                  <span>Up to {room.max_guests} guests</span>
                </div>
                {room.bed_type && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <Bed size={18} />
                    <span className="capitalize">{room.bed_type} bed</span>
                  </div>
                )}
                {room.size_sqm && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <Ruler size={18} />
                    <span>{room.size_sqm} m&sup2;</span>
                  </div>
                )}
              </div>

              <div className="prose prose-lg max-w-none mb-10">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                  About This Villa
                </h2>
                <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                  {room.description}
                </p>
              </div>

              {room.amenities && room.amenities.length > 0 && (
                <div>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                    Amenities &amp; Features
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {room.amenities.map((amenity) => (
                      <div
                        key={amenity}
                        className="flex items-center gap-3 px-4 py-3 bg-stone-50 rounded-xl"
                      >
                        <div className="w-2 h-2 rounded-full bg-primary-light shrink-0" />
                        <span className="text-gray-700">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {room.image_urls && room.image_urls.length > 4 && (
                <div className="mt-12">
                  <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                    More Photos
                  </h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {room.image_urls.slice(4).map((url, i) => (
                      <div
                        key={i}
                        className="aspect-[4/3] rounded-xl overflow-hidden"
                      >
                        <img
                          src={url}
                          alt={`${room.name} ${i + 5}`}
                          className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-1">
              <BookingForm room={room} />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
