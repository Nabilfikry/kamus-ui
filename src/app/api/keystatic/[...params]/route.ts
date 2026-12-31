import { makeRouteHandler } from '@keystatic/next/route-handler'
import config from '../../../../../keystatic.config'

const handler = makeRouteHandler({ config })
// Penyimpanan lokal tanpa login: di production API-nya ditutup.
const closed = () => new Response('Not found', { status: 404 })
const open = process.env.NODE_ENV !== 'production'

export const GET = open ? handler.GET : closed
export const POST = open ? handler.POST : closed
