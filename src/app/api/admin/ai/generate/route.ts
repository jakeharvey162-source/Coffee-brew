import { NextRequest, NextResponse } from 'next/server'
import { GoogleGenerativeAI } from '@google/generative-ai'
import { createClient } from '@/lib/supabase/server'
import { getAdminSession } from '@/lib/auth/admin-auth'

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '')

export async function POST(request: NextRequest) {
  try {
    const user = await getAdminSession()
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { prompt, history = [] } = await request.json()
    if (!prompt) return NextResponse.json({ error: 'Prompt required' }, { status: 400 })

    const supabase = await createClient()
    const { data: settings } = await supabase.from('site_settings').select('key, value')
    const settingsMap: Record<string, string> = {}
    settings?.forEach(s => {
      settingsMap[s.key] = typeof s.value === 'string' ? s.value.replace(/^"|"$/g, '') : JSON.stringify(s.value)
    })

    const systemContext = `You are an expert content creator and business assistant for ${settingsMap.site_name || 'Coffee Brew'}, a premium coffee shop in South Africa.

You help the admin team with:
- Writing blog posts, articles, and web content
- Creating menu descriptions and product copy
- Generating social media captions and marketing content
- SEO optimization and meta tag creation
- Business insights and recommendations
- Email templates and customer communications

Always write in a premium, sophisticated tone that matches a high-end coffee brand.
Be specific, creative, and deliver ready-to-use content.`

    const model = genAI.getGenerativeModel({
      model: 'gemini-1.5-flash',
      generationConfig: {
        maxOutputTokens: 2048,
        temperature: 0.8,
      },
    })

    const chat = model.startChat({
      history: [
        {
          role: 'user',
          parts: [{ text: systemContext }],
        },
        {
          role: 'model',
          parts: [{ text: `Understood! I'm ready to help create premium content for ${settingsMap.site_name || 'Coffee Brew'}.` }],
        },
        ...history.map((msg: { role: string; content: string }) => ({
          role: msg.role === 'user' ? 'user' : 'model',
          parts: [{ text: msg.content }],
        })),
      ],
    })

    const result = await chat.sendMessage(prompt)
    const response = result.response.text()

    return NextResponse.json({ response })
  } catch (error) {
    console.error('Admin AI error:', error)
    return NextResponse.json({ error: 'AI generation failed' }, { status: 500 })
  }
}
