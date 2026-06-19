'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Bot, Send, Sparkles, FileText, Coffee, Megaphone, Search, Loader2, Copy, CheckCircle } from 'lucide-react'

const quickPrompts = [
  { icon: FileText, label: 'Write Blog Post', prompt: 'Write a 500-word blog post about the art of pour-over coffee for our coffee shop blog. Make it engaging and educational.' },
  { icon: Coffee, label: 'Menu Description', prompt: 'Write compelling menu descriptions for 5 specialty coffee drinks. Include flavor notes and brewing method.' },
  { icon: Megaphone, label: 'Social Caption', prompt: 'Write 5 engaging Instagram captions for a premium coffee shop. Include relevant hashtags and emojis.' },
  { icon: Search, label: 'SEO Meta Tags', prompt: 'Generate SEO-optimized meta title and description for a premium coffee shop homepage in South Africa.' },
  { icon: Sparkles, label: 'Event Announcement', prompt: 'Write an exciting announcement for a coffee tasting event at our coffee shop. Include details about what attendees can expect.' },
  { icon: FileText, label: 'FAQ Content', prompt: 'Generate 10 frequently asked questions and detailed answers for a premium coffee shop website.' },
]

interface Message {
  role: 'user' | 'assistant'
  content: string
}

export default function AdminAIClient({ userRole }: { userRole: string }) {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null)

  async function sendMessage(text: string) {
    if (!text.trim() || loading) return

    const userMsg = text.trim()
    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: userMsg }])
    setLoading(true)

    try {
      const res = await fetch('/api/admin/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: userMsg, history: messages.slice(-10) }),
      })
      const data = await res.json()
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: data.response || 'Sorry, I could not generate a response.',
      }])
    } catch {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Error connecting to AI. Please try again.',
      }])
    } finally {
      setLoading(false)
    }
  }

  async function copyToClipboard(text: string, index: number) {
    await navigator.clipboard.writeText(text)
    setCopiedIndex(index)
    setTimeout(() => setCopiedIndex(null), 2000)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Quick Prompts */}
      <div className="lg:col-span-1">
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
          <h3 className="text-white font-semibold text-sm mb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#c8a96e]" />
            Quick Actions
          </h3>
          <div className="space-y-2">
            {quickPrompts.map((qp) => (
              <button
                key={qp.label}
                onClick={() => sendMessage(qp.prompt)}
                className="w-full flex items-center gap-2.5 p-2.5 rounded-lg bg-gray-800 hover:bg-gray-700 text-left transition-colors group"
              >
                <qp.icon className="w-4 h-4 text-[#c8a96e] flex-shrink-0" />
                <span className="text-gray-300 group-hover:text-white text-xs font-medium">{qp.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Chat Interface */}
      <div className="lg:col-span-3 flex flex-col">
        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden flex flex-col" style={{ minHeight: '600px' }}>
          {/* Header */}
          <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-800">
            <div className="w-8 h-8 rounded-lg bg-[#c8a96e]/10 flex items-center justify-center">
              <Bot className="w-4 h-4 text-[#c8a96e]" />
            </div>
            <div>
              <p className="text-white font-medium text-sm">Gemini AI Assistant</p>
              <p className="text-gray-500 text-xs">Content generation & business insights</p>
            </div>
            <div className="ml-auto flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-green-400" />
              <span className="text-green-400 text-xs">Online</span>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-center py-16">
                <div className="w-16 h-16 rounded-2xl bg-[#c8a96e]/10 flex items-center justify-center mb-4">
                  <Bot className="w-8 h-8 text-[#c8a96e]" />
                </div>
                <h3 className="text-white font-semibold mb-2">AI Content Assistant</h3>
                <p className="text-gray-500 text-sm max-w-sm">
                  Ask me to write blog posts, menu descriptions, social media captions, SEO content, or anything else for your coffee shop.
                </p>
              </div>
            )}
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  msg.role === 'user' ? 'bg-[#c8a96e]/20' : 'bg-[#c8a96e]/10'
                }`}>
                  {msg.role === 'user'
                    ? <span className="text-[#c8a96e] text-xs font-bold">You</span>
                    : <Bot className="w-4 h-4 text-[#c8a96e]" />
                  }
                </div>
                <div className={`max-w-[80%] ${msg.role === 'user' ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
                  <div className={`px-4 py-3 rounded-xl text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-[#c8a96e]/10 text-white rounded-tr-sm'
                      : 'bg-gray-800 text-gray-200 rounded-tl-sm'
                  }`}>
                    {msg.content}
                  </div>
                  {msg.role === 'assistant' && (
                    <button
                      onClick={() => copyToClipboard(msg.content, i)}
                      className="flex items-center gap-1 text-gray-600 hover:text-gray-400 text-xs transition-colors"
                    >
                      {copiedIndex === i ? (
                        <><CheckCircle className="w-3 h-3 text-green-400" /> Copied</>
                      ) : (
                        <><Copy className="w-3 h-3" /> Copy</>
                      )}
                    </button>
                  )}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#c8a96e]/10 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-[#c8a96e]" />
                </div>
                <div className="bg-gray-800 rounded-xl rounded-tl-sm px-4 py-3 flex items-center gap-2">
                  <Loader2 className="w-4 h-4 text-[#c8a96e] animate-spin" />
                  <span className="text-gray-400 text-sm">Generating...</span>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-800">
            <div className="flex gap-3">
              <textarea
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    sendMessage(input)
                  }
                }}
                placeholder="Ask me to write content, generate ideas, or help with your business..."
                rows={2}
                className="flex-1 bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-[#c8a96e]/60 resize-none"
              />
              <button
                onClick={() => sendMessage(input)}
                disabled={!input.trim() || loading}
                className="px-4 bg-[#c8a96e] text-[#0d0700] rounded-xl font-semibold hover:bg-[#b8995e] transition-colors disabled:opacity-50 flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <p className="text-gray-600 text-xs mt-2">Press Enter to send, Shift+Enter for new line</p>
          </div>
        </div>
      </div>
    </div>
  )
}
