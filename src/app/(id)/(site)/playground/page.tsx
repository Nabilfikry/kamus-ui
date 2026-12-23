import { redirect } from 'next/navigation'
import { localPath } from '@/lib/lang'
import { playgroundTopics } from '@/lib/registry'

export default function Page() {
  redirect(localPath('id', `/playground/${playgroundTopics[0].slug}`))
}
