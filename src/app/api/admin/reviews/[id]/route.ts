import { createCRUDRoutes } from '@/lib/api/crud-factory'
const { PATCH, DELETE } = createCRUDRoutes('reviews', ['author_name', 'author_email', 'rating', 'content', 'source', 'is_approved', 'is_featured'])
export { PATCH, DELETE }
