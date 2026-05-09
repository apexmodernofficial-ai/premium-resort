'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Calendar, Users as UsersIcon, Loader2 } from 'lucide-react'
import type { Room } from '@/lib/types'
import { formatCurrency, getNights } from '@/lib/utils'

interface Props {
  room: Room
}

export default function BookingForm({ room }: Props) {
  const router = useRouter()
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState('2')
  const [availability, setAvailability] = useState<boolean | null>(null)
  const [checking, setChecking] = useState(false)

  const today = new Date().toISOString().split('T')[0]

  const nights = checkIn && checkOut ? getNights(checkIn, checkOut) : 0
  const total = nights * room.price_per_night

  async function checkAvailability() {
    if (!checkIn || !checkOut) return
    setChecking(true)
    setAvailability(null)

    try {
      const res = await fetch(
        `/api/bookings/availability?room_id=${room.id}&check_in=${checkIn}&check_out=${checkOut}`
      )
      const data = await res.json()
      setAvailability(data.available)
    } catch {
      setAvailability(false)
    } finally {
      setChecking(false)
    }
  }

  function handleBook() {
    const params = new URLSearchParams({
      room_id: room.id,
      check_in: checkIn,
      check_out: checkOut,
      guests,
      nights: nights.toString(),
    })
    router.push(`/booking?${params.toString()}`)
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 sticky top-24">
      <div className="mb-6">
        <p className="text-sm text-gray-400">From</p>
        <p className="text-3xl font-bold text-primary">
          {formatCurrency(room.price_per_night)}
          <span className="text-base font-normal text-gray-400">/night</span>
        </p>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="input-label">Check In</label>
            <div className="relative">
              <Calendar
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="date"
                value={checkIn}
                onChange={(e) => {
                  setCheckIn(e.target.value)
                  setAvailability(null)
                }}
                min={today}
                className="input-field pl-10"
              />
            </div>
          </div>
          <div>
            <label className="input-label">Check Out</label>
            <div className="relative">
              <Calendar
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="date"
                value={checkOut}
                onChange={(e) => {
                  setCheckOut(e.target.value)
                  setAvailability(null)
                }}
                min={checkIn || today}
                className="input-field pl-10"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="input-label">Guests</label>
          <div className="relative">
            <UsersIcon
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <select
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="input-field pl-10"
            >
              {Array.from({ length: room.max_guests }, (_, i) => i + 1).map(
                (n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? 'Guest' : 'Guests'}
                  </option>
                )
              )}
            </select>
          </div>
        </div>
      </div>

      {availability === null && checkIn && checkOut && (
        <button
          onClick={checkAvailability}
          disabled={checking}
          className="btn-secondary w-full mt-4"
        >
          {checking ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Checking...
            </>
          ) : (
            'Check Availability'
          )}
        </button>
      )}

      {availability === true && nights > 0 && (
        <div className="mt-4 space-y-3">
          <div className="bg-green-50 border border-green-200 rounded-xl p-4">
            <p className="text-green-700 font-medium">Available for your dates!</p>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>
                {formatCurrency(room.price_per_night)} x {nights} nights
              </span>
              <span>{formatCurrency(total)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Taxes &amp; fees</span>
              <span>Included</span>
            </div>
            <div className="flex justify-between font-semibold text-gray-900 pt-2 border-t border-gray-200 text-base">
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </div>
          </div>

          <button onClick={handleBook} className="btn-primary w-full">
            Book Now
          </button>
        </div>
      )}

      {availability === false && (
        <div className="mt-4 bg-red-50 border border-red-200 rounded-xl p-4">
          <p className="text-red-700 font-medium">
            Not available for these dates.
          </p>
          <p className="text-red-600 text-sm mt-1">
            Please try different dates or contact our concierge.
          </p>
        </div>
      )}
    </div>
  )
}
