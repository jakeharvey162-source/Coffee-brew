import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  try {
    const { path } = await request.json()
    const supabase = await createClient()
    await supabase.from('page_views').insert({
      page_path: path,
      user_agent: request.headers.get('user-agent'),
      referrer: request.headers.get('referer'),
    })
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ success: false })
  }
}
