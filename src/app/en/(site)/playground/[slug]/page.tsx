import { playgroundRoute } from '@/views/client-routes'

const route = playgroundRoute('en')
export const { generateStaticParams, generateMetadata } = route
export const dynamicParams = false
export default route.Page
