import { redirect } from 'next/navigation'
import { getAdminSession } from '@/lib/auth/admin-auth'
import AdminAIClient from '@/components/admin/AdminAIClient'

export default async function AdminAIPage() {
  const user = await getAdminSession()
  if (!user) redirect('/admin/login')

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">AI Assistant</h1>
        <p className="text-gray-400 mt-1">
          Powered by Gemini AI — generate content, get insights, and manage your coffee shop smarter.
        </p>
      </div>
      <AdminAIClient userRole={user.role} />
    </div>
  )
}
