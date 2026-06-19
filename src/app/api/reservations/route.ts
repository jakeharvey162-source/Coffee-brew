import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const supabase = await createClient()

    const { data, error } = await supabase
      .from('reservations')
      .insert({
        first_name: formData.get('first_name') as string,
        last_name: formData.get('last_name') as string,
        email: formData.get('email') as string,
        phone: formData.get('phone') as string,
        date: formData.get('date') as string,
        time: formData.get('time') as string,
        guests: parseInt(formData.get('guests') as string) || 2,
        location_id: formData.get('location_id') as string || null,
        notes: formData.get('notes') as string || null,
        status: 'pending',
      })
      .select()
      .single()

    if (error) return NextResponse.json({ error: error.message }, { status: 500 })

    return NextResponse.json({ reservation: data, success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create reservation' }, { status: 500 })
  }
}

export async function GET() {
  const supabase = await createClient()
  const { data } = await supabase
    .from('reservations')
    .select('*, locations(name, city)')
    .order('date', { ascending: false })
    .order('time', { ascending: false })
  return NextResponse.json({ reservations: data })
}
