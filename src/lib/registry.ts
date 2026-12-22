import topics from 'virtual:content/topics'
import { categories, groups, type CategoryId, type Topic } from './topic'

/** Daftar berkas per topik cukup besar, jadi dimuat terpisah dari halaman pertama. */
export const loadDoc = async (topic: Topic) => (await import('./loaders')).loadDoc(topic)
export const loadDemo = async (topic: Topic) => (await import('./loaders')).loadDemo(topic)
export const loadSource = async (topic: Topic) => (await import('./loaders')).loadSource(topic)

export { topics }
const bySlug = new Map(topics.map((t) => [t.slug, t]))
export const findTopic = (slug = '') => bySlug.get(slug)
export const playgroundTopics = topics.filter((t) => t.hasControls)
export const categoryLabel = (id: CategoryId) => categories.find((c) => c.id === id)!.label
export const topicsByCategory = categories
  .map((c) => ({ ...c, topics: topics.filter((t) => t.category === c.id) }))
  .filter((c) => c.topics.length > 0)
export const categoriesByGroup = groups
  .map((g) => ({ ...g, categories: topicsByCategory.filter((c) => c.group === g.id) }))
  .filter((g) => g.categories.length > 0)

/** Topik pilihan penulis, dilengkapi topik sekategori yang labelnya paling mirip. */
export function relatedTopics(topic: Topic, chosen: string[] = [], count = 6): Topic[] {
  const picked = chosen.map((slug) => bySlug.get(slug)!)
  const score = (t: Topic) => t.tags.filter((tag) => topic.tags.includes(tag)).length + (t.category === topic.category ? 1.5 : 0)
  const rest = topics
    .filter((t) => t !== topic && !picked.includes(t) && score(t) > 1)
    .sort((a, b) => score(b) - score(a))
  return [...picked, ...rest].slice(0, Math.max(count, picked.length))
}
