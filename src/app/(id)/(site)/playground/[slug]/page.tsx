import { playgroundRoute } from '@/views/client-routes'

const route = playgroundRoute('id')
export const { generateStaticParams, generateMetadata } = route
export const dynamicParams = false
export default route.Page
