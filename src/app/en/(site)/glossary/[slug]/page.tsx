import { termRoute } from '@/views/term'

const route = termRoute('en')
export const { generateStaticParams, generateMetadata } = route
export const dynamicParams = false
export default route.Page
