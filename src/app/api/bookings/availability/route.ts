import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const roomId = searchParams.get('room_id')
    const checkIn = searchParams.get('check_in')
    const checkOut = searchParams.get('check_out')

    if (!roomId || !checkIn || !checkOut) {
      return NextResponse.json(
        { error: 'room_id, check_in, and check_out are required' },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    const { data: conflicts, error } = await supabase
      .from('bookings')
      .select('id')
      .eq('room_id', roomId)
      .in('status', ['pending', 'confirmed'])
      .or(`check_in.lt.${checkOut},check_out.gt.${checkIn}`)
      .limit(1)

    if (error) {
      console.error('Availability check error:', error)
      return NextResponse.json(
        { error: 'Failed to check availability' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      available: !conflicts || conflicts.length === 0,
    })
  } catch (err) {
    console.error('Availability API error:', err)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
