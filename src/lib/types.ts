export interface Room {
  id: string
  name: string
  slug: string
  type: 'overwater_villa' | 'beach_villa' | 'presidential_suite' | 'garden_bungalow'
  description: string
  short_description: string | null
  price_per_night: number
  max_guests: number
  bed_type: string | null
  size_sqm: number | null
  amenities: string[]
  image_urls: string[]
  featured: boolean
  status: 'available' | 'maintenance' | 'occupied'
  created_at: string
  updated_at: string
}

export interface Booking {
  id: string
  room_id: string
  guest_name: string
  guest_email: string
  guest_phone: string | null
  check_in: string
  check_out: string
  guests: number
  special_requests: string | null
  total_price: number | null
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed'
  created_at: string
}

export interface BookingWithRoom extends Booking {
  room: Room
}

export interface Contact {
  id: string
  name: string
  email: string
  phone: string | null
  message: string
  read: boolean
  created_at: string
}

export interface Amenity {
  id: string
  name: string
  slug: string
  category: 'dining' | 'spa' | 'activity' | 'service'
  description: string
  short_description: string | null
  price: string | null
  image_urls: string[]
  featured: boolean
  created_at: string
}

export interface GalleryItem {
  id: string
  title: string
  description: string | null
  image_url: string
  category: string | null
  featured: boolean
  created_at: string
}

export interface BookingFormData {
  room_id: string
  guest_name: string
  guest_email: string
  guest_phone?: string
  check_in: string
  check_out: string
  guests: number
  special_requests?: string
}

export interface ContactFormData {
  name: string
  email: string
  phone?: string
  message: string
}

export interface NewsletterFormData {
  email: string
}
