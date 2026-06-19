import { createCRUDRoutes } from '@/lib/api/crud-factory'
const { PATCH, DELETE } = createCRUDRoutes('products', ['name', 'slug', 'description', 'price', 'compare_price', 'image_url', 'category', 'sku', 'stock', 'is_active', 'is_featured'])
export { PATCH, DELETE }
