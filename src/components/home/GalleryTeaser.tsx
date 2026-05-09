import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import type { GalleryItem } from '@/lib/types'
import { GALLERY_CATEGORY_LABELS } from '@/lib/utils'

export default async function GalleryTeaser() {
  const supabase = await createClient()

  const { data: images } = await supabase
    .from('gallery')
    .select('*')
    .eq('featured', true)
    .limit(6)
    .returns<GalleryItem[]>()

  if (!images || images.length === 0) {
    return null
  }

  return (
    <section className="py-24 bg-gray-900 text-white">
      <div className="container-wide">
        <div className="text-center mb-16">
          <p className="text-primary-light font-semibold tracking-wide uppercase text-sm mb-3">
            Visual Journey
          </p>
          <h2 className="section-heading text-white">Our Paradise in Pictures</h2>
          <p className="section-subheading mx-auto text-gray-400">
            Immerse yourself in the beauty of Azure Haven through our curated gallery.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((image, index) => (
            <div
              key={image.id}
              className={`relative overflow-hidden rounded-2xl ${
                index === 0 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
            >
              <img
                src={image.image_url}
                alt={image.title}
                className="w-full h-full object-cover aspect-square md:aspect-auto hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-overlay opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div>
                  <p className="text-white font-medium">{image.title}</p>
                  {image.category && (
                    <span className="text-primary-light text-sm">
                      {GALLERY_CATEGORY_LABELS[image.category] || image.category}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/gallery" className="btn-outline">
            Explore Full Gallery
          </Link>
        </div>
      </div>
    </section>
  )
}
