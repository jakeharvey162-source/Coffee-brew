import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const supabase = await createClient()

    // Try RPC first, fall back to manual increment
    const { error: rpcError } = await supabase.rpc('increment_ad_clicks', { ad_id: id })
    if (rpcError) {
      // Fallback: manual increment
      const { data: ad } = await supabase.from('advertisements').select('clicks').eq('id', id).single()
      if (ad) {
        await supabase.from('advertisements').update({ clicks: (ad.clicks || 0) + 1 }).eq('id', id)
      }
    }

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ success: false })
  }
}
