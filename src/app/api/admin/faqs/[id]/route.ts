import { createCRUDRoutes } from '@/lib/api/crud-factory'
const { PATCH, DELETE } = createCRUDRoutes('faqs', ['question', 'answer', 'category', 'is_active', 'sort_order'])
export { PATCH, DELETE }
