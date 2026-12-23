import { docRoute } from '@/views/doc'

const route = docRoute('en')
export const { generateStaticParams, generateMetadata } = route
export const dynamicParams = false
export default route.Page
