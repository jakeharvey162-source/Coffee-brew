import { redirect } from 'next/navigation'
import { getAdminSession } from '@/lib/auth/admin-auth'
import { createClient } from '@/lib/supabase/server'
import ReservationsAdminClient from '@/components/admin/ReservationsAdminClient'

export default async function ReservationsAdminPage() {
  const user = await getAdminSession()
  if (!user) redirect('/admin/login')

  const supabase = await createClient()
  const { data: reservations } = await supabase
    .from('reservations')
    .select('*, locations(name)')
    .order('date', { ascending: false })
    .order('time', { ascending: false })
    .limit(100)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Reservations</h1>
        <p className="text-gray-400 mt-1">Manage table bookings and reservations.</p>
      </div>
      <ReservationsAdminClient reservations={reservations || []} />
    </div>
  )
}
