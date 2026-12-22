import type { ComponentType } from 'react'
import type { Controls, Values } from './controls'
import type { Topic, TopicDetail } from './topic'

export interface DemoModule {
  default: ComponentType<Values>
  controls?: Controls
}
export interface DocModule {
  default: ComponentType
  frontmatter: TopicDetail
}

const docs = import.meta.glob<DocModule>('../content/*/*/index.mdx')
const demos = import.meta.glob<DemoModule>('../content/*/*/demo.tsx')
const sources = import.meta.glob<string>('../content/*/*/demo.tsx', { query: '?raw', import: 'default' })

const key = (topic: Topic, file: string) => `../content/${topic.category}/${topic.slug}/${file}`

export const loadDoc = (topic: Topic) => docs[key(topic, 'index.mdx')]()
export const loadDemo = (topic: Topic) => demos[key(topic, 'demo.tsx')]()
export const loadSource = (topic: Topic) => sources[key(topic, 'demo.tsx')]()
