import { createCRUDRoutes } from '@/lib/api/crud-factory'
const { POST } = createCRUDRoutes('locations', ['name', 'address', 'city', 'province', 'country', 'phone', 'email', 'google_maps_url', 'hours_summary', 'is_active', 'sort_order'])
export { POST }
