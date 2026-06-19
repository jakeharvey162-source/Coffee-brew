import { NextRequest, NextResponse } from 'next/server'
import { GoogleGenerativeAI } from '@google/generative-ai'
import { createClient } from '@/lib/supabase/server'

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '')

export async function POST(request: NextRequest) {
  try {
    const { message, history = [] } = await request.json()

    if (!message) {
      return NextResponse.json({ error: 'Message required' }, { status: 400 })
    }

    const supabase = await createClient()

    // Fetch live context from database
    const [
      { data: menuItems },
      { data: locations },
      { data: settings },
      { data: faqs },
    ] = await Promise.all([
      supabase.from('menu_items').select('name, description, price, menu_categories(name)').eq('is_available', true).limit(30),
      supabase.from('locations').select('name, address, city, phone, hours_summary').eq('is_active', true),
      supabase.from('site_settings').select('key, value'),
      supabase.from('faqs').select('question, answer').eq('is_active', true).limit(20),
    ])

    const settingsMap: Record<string, string> = {}
    settings?.forEach(s => {
      settingsMap[s.key] = typeof s.value === 'string' ? s.value.replace(/^"|"$/g, '') : JSON.stringify(s.value)
    })

    const menuText = menuItems?.map(item => {
      const catData = item.menu_categories as unknown as { name: string } | null
      const cat = catData?.name || 'General'
      return `- ${item.name} (${cat})${item.price ? ` - R${item.price}` : ''}${item.description ? `: ${item.description}` : ''}`
    }).join('\n') || 'Menu information not available'

    const locationsText = locations?.map(loc =>
      `- ${loc.name}: ${loc.address}, ${loc.city}${loc.phone ? ` | Tel: ${loc.phone}` : ''}${loc.hours_summary ? ` | Hours: ${loc.hours_summary}` : ''}`
    ).join('\n') || 'Location information not available'

    const faqsText = faqs?.map(faq => `Q: ${faq.question}\nA: ${faq.answer}`).join('\n\n') || ''

    const systemPrompt = `You are a friendly, knowledgeable assistant for ${settingsMap.site_name || 'Coffee Brew'}, a premium coffee shop in South Africa.

Your role is to help customers with:
- Menu questions and recommendations
- Reservation inquiries (direct them to /reservations)
- Location and hours information
- Events and promotions
- General coffee knowledge

CURRENT MENU:
${menuText}

LOCATIONS:
${locationsText}

${faqsText ? `FREQUENTLY ASKED QUESTIONS:\n${faqsText}` : ''}

CONTACT:
- Email: ${settingsMap.contact_email || 'Not available'}
- Phone: ${settingsMap.contact_phone || 'Not available'}
- WhatsApp: ${settingsMap.whatsapp_number || 'Not available'}

GUIDELINES:
- Be warm, friendly, and conversational
- Keep responses concise (2-4 sentences max unless listing menu items)
- For reservations, direct customers to the /reservations page or WhatsApp
- If you don't know something specific, be honest and suggest they contact us directly
- Use "we" and "our" when referring to the coffee shop
- Don't make up prices or information not in the context above
- Respond in the same language the customer uses`

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })

    const chat = model.startChat({
      history: [
        {
          role: 'user',
          parts: [{ text: systemPrompt }],
        },
        {
          role: 'model',
          parts: [{ text: `Understood! I'm ready to help customers of ${settingsMap.site_name || 'Coffee Brew'} with accurate, friendly responses.` }],
        },
        ...history.map((msg: { role: string; content: string }) => ({
          role: msg.role === 'user' ? 'user' : 'model',
          parts: [{ text: msg.content }],
        })),
      ],
    })

    const result = await chat.sendMessage(message)
    const response = result.response.text()

    // Log to analytics (non-blocking)
    try {
      await supabase.from('ai_chat_logs').insert({
        message,
        response,
        session_id: request.headers.get('x-session-id') || null,
      })
    } catch {
      // Non-blocking — ignore logging errors
    }

    return NextResponse.json({ response })
  } catch (error) {
    console.error('AI chat error:', error)
    return NextResponse.json(
      { response: "I'm sorry, I'm having trouble right now. Please contact us directly or try again shortly." },
      { status: 200 }
    )
  }
}
