import { termRoute } from '@/views/term'

const route = termRoute('id')
export const { generateStaticParams, generateMetadata } = route
export const dynamicParams = false
export default route.Page
