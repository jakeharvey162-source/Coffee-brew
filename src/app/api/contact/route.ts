import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const supabase = await createClient()

    const { data, error } = await supabase
      .from('contact_messages')
      .insert({
        name: formData.get('name') as string,
        email: formData.get('email') as string,
        subject: formData.get('subject') as string || null,
        message: formData.get('message') as string,
        status: 'unread',
      })
      .select()
      .single()

    if (error) return NextResponse.json({ error: error.message }, { status: 500 })
    return NextResponse.json({ success: true, message: data })
  } catch {
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 })
  }
}
