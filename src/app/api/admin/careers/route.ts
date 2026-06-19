import { createCRUDRoutes } from '@/lib/api/crud-factory'
const { POST } = createCRUDRoutes('job_listings', ['title', 'department', 'location', 'type', 'description', 'requirements', 'apply_url', 'apply_email', 'is_active'])
export { POST }
