import { createClient } from '@/lib/supabase/server'
import type { Amenity } from '@/lib/types'
import { AMENITY_CATEGORY_LABELS } from '@/lib/utils'
import { UtensilsCrossed, Waves, Sparkles, Gem } from 'lucide-react'

const categoryIcons: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  dining: UtensilsCrossed,
  spa: Sparkles,
  activity: Waves,
  service: Gem,
}

export default async function AmenitiesPage() {
  const supabase = await createClient()

  const { data: amenities } = await supabase
    .from('amenities_services')
    .select('*')
    .order('category')
    .order('featured', { ascending: false })
    .returns<Amenity[]>()

  const grouped = (amenities || []).reduce<Record<string, Amenity[]>>((acc, item) => {
    if (!acc[item.category]) acc[item.category] = []
    acc[item.category].push(item)
    return acc
  }, {})

  return (
    <>
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1920&q=80)',
          }}
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Amenities &amp; Services
          </h1>
          <p className="text-lg text-white/70 max-w-lg mx-auto">
            World-class dining, rejuvenating spa treatments, and unforgettable
            experiences await at Azure Haven.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-wide">
          {Object.entries(AMENITY_CATEGORY_LABELS).map(([category, label]) => {
            const items = grouped[category]
            if (!items || items.length === 0) return null
            const Icon = categoryIcons[category] || Gem

            return (
              <div key={category} className="mb-20 last:mb-0">
                <div className="flex items-center gap-3 mb-10">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Icon size={24} className="text-primary" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">{label}</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="card flex flex-col md:flex-row overflow-hidden"
                    >
                      <div className="md:w-2/5 h-48 md:h-auto shrink-0">
                        <img
                          src={item.image_urls?.[0] || 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80'}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-6 flex flex-col justify-between">
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900 mb-2">
                            {item.name}
                          </h3>
                          <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">
                            {item.description}
                          </p>
                        </div>
                        <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                          {item.price ? (
                            <span className="text-primary font-semibold">
                              {item.price}
                            </span>
                          ) : (
                            <span className="text-green-600 font-medium text-sm">
                              Complimentary
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </>
  )
}
