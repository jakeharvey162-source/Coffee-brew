import { createCRUDRoutes } from '@/lib/api/crud-factory'
const { PATCH, DELETE } = createCRUDRoutes('events', ['title', 'description', 'event_date', 'event_time', 'location_name', 'capacity', 'price', 'image_url', 'registration_url', 'is_active'])
export { PATCH, DELETE }
