'use client'
import type { ComponentType } from 'react'
import { demos } from '@/generated/demos'
import type { Controls, Values } from './controls'
import type { Lang } from './lang'
import type { Topic } from './topic'

export interface DemoModule {
  default: ComponentType<Values>
  controls?: Controls
}

export const loadDemo = (topic: Topic, lang: Lang = 'id') => demos[lang][topic.slug]() as Promise<DemoModule>
