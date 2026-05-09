'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { ROOM_TYPE_LABELS } from '@/lib/utils'
import { X } from 'lucide-react'

const GUEST_OPTIONS = [
  { value: '', label: 'All Guests' },
  { value: '1', label: '1 Guest' },
  { value: '2', label: '2 Guests' },
  { value: '4', label: '4 Guests' },
  { value: '6', label: '6 Guests' },
]

export default function RoomFilters() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const activeType = searchParams.get('type') || ''
  const activeGuests = searchParams.get('guests') || ''

  function setFilter(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString())
    if (value) {
      params.set(key, value)
    } else {
      params.delete(key)
    }
    router.push(`/rooms?${params.toString()}`)
  }

  function clearFilters() {
    router.push('/rooms')
  }

  const hasFilters = activeType || activeGuests

  return (
    <div className="flex flex-wrap items-center gap-4">
      <div className="flex flex-wrap gap-2">
        {Object.entries(ROOM_TYPE_LABELS).map(([value, label]) => (
          <button
            key={value}
            onClick={() => setFilter('type', activeType === value ? '' : value)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              activeType === value
                ? 'bg-primary text-white shadow-md'
                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <select
        value={activeGuests}
        onChange={(e) => setFilter('guests', e.target.value)}
        className="input-field w-auto py-2 text-sm"
      >
        {GUEST_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      {hasFilters && (
        <button
          onClick={clearFilters}
          className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 transition-colors"
        >
          <X size={14} />
          Clear filters
        </button>
      )}
    </div>
  )
}
