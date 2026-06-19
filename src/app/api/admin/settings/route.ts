import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET() {
  const supabase = await createClient()
  const { data } = await supabase.from('site_settings').select('*').order('category')
  return NextResponse.json({ settings: data })
}

export async function POST(request: NextRequest) {
  const supabase = await createClient()
  const body = await request.json()

  const updates = Object.entries(body).map(([key, value]) => ({
    key,
    value: JSON.stringify(value),
    updated_at: new Date().toISOString(),
  }))

  for (const update of updates) {
    await supabase
      .from('site_settings')
      .upsert(update, { onConflict: 'key' })
  }

  return NextResponse.json({ success: true })
}
