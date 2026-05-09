import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { z } from 'zod'

const bookingSchema = z.object({
  room_id: z.string().uuid(),
  guest_name: z.string().min(2, 'Name must be at least 2 characters'),
  guest_email: z.string().email('Invalid email address'),
  guest_phone: z.string().optional(),
  check_in: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format'),
  check_out: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format'),
  guests: z.number().int().min(1).max(10),
  special_requests: z.string().optional(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const parsed = bookingSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0].message },
        { status: 400 }
      )
    }

    const { room_id, guest_name, guest_email, guest_phone, check_in, check_out, guests, special_requests } = parsed.data

    const supabase = await createClient()

    const { data: room } = await supabase
      .from('rooms')
      .select('price_per_night, max_guests')
      .eq('id', room_id)
      .single()

    if (!room) {
      return NextResponse.json({ error: 'Room not found' }, { status: 404 })
    }

    if (guests > room.max_guests) {
      return NextResponse.json(
        { error: `Maximum ${room.max_guests} guests allowed` },
        { status: 400 }
      )
    }

    const { data: conflicts } = await supabase
      .from('bookings')
      .select('id')
      .eq('room_id', room_id)
      .in('status', ['pending', 'confirmed'])
      .or(`check_in.lte.${check_out},check_out.gte.${check_in}`)
      .limit(1)

    if (conflicts && conflicts.length > 0) {
      return NextResponse.json(
        { error: 'Room is not available for these dates' },
        { status: 409 }
      )
    }

    const nights = Math.max(
      1,
      Math.round(
        (new Date(check_out).getTime() - new Date(check_in).getTime()) /
          (1000 * 60 * 60 * 24)
      )
    )

    const total_price = nights * room.price_per_night

    const { data: booking, error: insertError } = await supabase
      .from('bookings')
      .insert({
        room_id,
        guest_name,
        guest_email,
        guest_phone: guest_phone || null,
        check_in,
        check_out,
        guests,
        special_requests: special_requests || null,
        total_price,
        status: 'pending',
      })
      .select()
      .single()

    if (insertError) {
      console.error('Booking insert error:', insertError)
      return NextResponse.json(
        { error: 'Failed to create booking' },
        { status: 500 }
      )
    }

    return NextResponse.json({ booking }, { status: 201 })
  } catch (err) {
    console.error('Booking API error:', err)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
