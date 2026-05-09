'use client'

import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Loader2, CheckCircle, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import type { Room } from '@/lib/types'
import { formatCurrency } from '@/lib/utils'

function BookingContent() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const roomId = searchParams.get('room_id')
  const checkIn = searchParams.get('check_in')
  const checkOut = searchParams.get('check_out')
  const guests = searchParams.get('guests')
  const nights = searchParams.get('nights')

  const [room, setRoom] = useState<Room | null>(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    guest_name: '',
    guest_email: '',
    guest_phone: '',
    special_requests: '',
  })

  useEffect(() => {
    if (!roomId) return

    async function loadRoom() {
      const supabase = createClient()
      const { data } = await supabase
        .from('rooms')
        .select('*')
        .eq('id', roomId)
        .single<Room>()
      setRoom(data)
      setLoading(false)
    }

    loadRoom()
  }, [roomId])

  useEffect(() => {
    if (!roomId || !checkIn || !checkOut) {
      router.push('/rooms')
    }
  }, [roomId, checkIn, checkOut, router])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    setError('')

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          room_id: roomId,
          guest_name: form.guest_name,
          guest_email: form.guest_email,
          guest_phone: form.guest_phone || undefined,
          check_in: checkIn,
          check_out: checkOut,
          guests: parseInt(guests || '1'),
          special_requests: form.special_requests || undefined,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || 'Booking failed')
        setSubmitting(false)
        return
      }

      setSuccess(true)
    } catch {
      setError('Failed to complete booking. Please try again.')
      setSubmitting(false)
    }
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-50 py-20">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} className="text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Booking Confirmed!
          </h1>
          <p className="text-gray-500 mb-2">
            Thank you, {form.guest_name}. Your booking request has been received.
          </p>
          <p className="text-gray-500 mb-8">
            Our concierge team will contact you at {form.guest_email} within 24 hours
            to finalize your reservation.
          </p>
          <Link href="/" className="btn-primary">
            Back to Home
          </Link>
        </div>
      </div>
    )
  }

  const totalNights = parseInt(nights || '0')
  const totalPrice = room ? totalNights * room.price_per_night : 0

  return (
    <>
      <section className="relative h-[35vh] min-h-[280px] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1920&q=80)',
          }}
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Complete Your Booking
          </h1>
          <p className="text-lg text-white/70">
            Just a few more details and paradise is yours.
          </p>
        </div>
      </section>

      <section className="py-16 bg-stone-50">
        <div className="container-wide">
          <Link
            href={`/rooms/${room?.slug || ''}`}
            className="inline-flex items-center gap-1 text-gray-500 hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft size={18} />
            Back to room details
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Guest Information
                </h2>

                <div className="space-y-5">
                  <div>
                    <label className="input-label">Full Name *</label>
                    <input
                      type="text"
                      value={form.guest_name}
                      onChange={(e) =>
                        setForm({ ...form, guest_name: e.target.value })
                      }
                      placeholder="John Smith"
                      required
                      className="input-field"
                    />
                  </div>

                  <div>
                    <label className="input-label">Email Address *</label>
                    <input
                      type="email"
                      value={form.guest_email}
                      onChange={(e) =>
                        setForm({ ...form, guest_email: e.target.value })
                      }
                      placeholder="john@example.com"
                      required
                      className="input-field"
                    />
                  </div>

                  <div>
                    <label className="input-label">Phone Number</label>
                    <input
                      type="tel"
                      value={form.guest_phone}
                      onChange={(e) =>
                        setForm({ ...form, guest_phone: e.target.value })
                      }
                      placeholder="+1 234 567 8900"
                      className="input-field"
                    />
                  </div>

                  <div>
                    <label className="input-label">Special Requests</label>
                    <textarea
                      value={form.special_requests}
                      onChange={(e) =>
                        setForm({ ...form, special_requests: e.target.value })
                      }
                      placeholder="Allergies, airport transfer, special occasions..."
                      rows={4}
                      className="input-field resize-none"
                    />
                  </div>
                </div>

                {error && (
                  <div className="mt-4 bg-red-50 border border-red-200 rounded-xl p-4">
                    <p className="text-red-700 text-sm">{error}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary w-full mt-6"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Processing...
                    </>
                  ) : (
                    'Confirm Booking'
                  )}
                </button>
              </form>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-24">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Booking Summary
                </h3>

                {loading ? (
                  <div className="animate-pulse space-y-3">
                    <div className="h-40 bg-gray-200 rounded-xl" />
                    <div className="h-4 bg-gray-200 rounded w-3/4" />
                    <div className="h-4 bg-gray-200 rounded w-1/2" />
                  </div>
                ) : room ? (
                  <>
                    <div className="relative h-48 rounded-xl overflow-hidden mb-4">
                      <img
                        src={room.image_urls?.[0] || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80'}
                        alt={room.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <h4 className="font-semibold text-gray-900">{room.name}</h4>

                    <div className="mt-4 space-y-2 text-sm">
                      <div className="flex justify-between text-gray-600">
                        <span>Check-in</span>
                        <span className="font-medium text-gray-900">{checkIn}</span>
                      </div>
                      <div className="flex justify-between text-gray-600">
                        <span>Check-out</span>
                        <span className="font-medium text-gray-900">{checkOut}</span>
                      </div>
                      <div className="flex justify-between text-gray-600">
                        <span>Guests</span>
                        <span className="font-medium text-gray-900">{guests}</span>
                      </div>
                      <div className="flex justify-between text-gray-600">
                        <span>Nights</span>
                        <span className="font-medium text-gray-900">{totalNights}</span>
                      </div>

                      <div className="pt-3 mt-3 border-t border-gray-200 space-y-2">
                        <div className="flex justify-between text-gray-600">
                          <span>
                            {formatCurrency(room.price_per_night)} x {totalNights}{' '}
                            nights
                          </span>
                          <span>{formatCurrency(totalPrice)}</span>
                        </div>
                        <div className="flex justify-between text-gray-600">
                          <span>Taxes &amp; fees</span>
                          <span>Included</span>
                        </div>
                        <div className="flex justify-between font-bold text-gray-900 text-base pt-2 border-t border-gray-200">
                          <span>Total</span>
                          <span className="text-primary">
                            {formatCurrency(totalPrice)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <p className="text-gray-500">Room not found.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default function BookingPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <Loader2 size={32} className="animate-spin text-primary" />
        </div>
      }
    >
      <BookingContent />
    </Suspense>
  )
}
