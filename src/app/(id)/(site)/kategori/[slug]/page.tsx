import { categoryRoute } from '@/views/category'

const route = categoryRoute('id')
export const { generateStaticParams, generateMetadata } = route
export const dynamicParams = false
export default route.Page
