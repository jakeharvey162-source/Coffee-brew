import { createCRUDRoutes } from '@/lib/api/crud-factory'
const { POST } = createCRUDRoutes('faqs', ['question', 'answer', 'category', 'is_active', 'sort_order'])
export { POST }
