'use client'
import { MotionConfig } from 'motion/react'
import type { ReactNode } from 'react'
import { LangProvider } from '@/lib/i18n'
import type { Lang } from '@/lib/lang'

export const Providers = ({ lang, children }: { lang: Lang; children: ReactNode }) => (
  <LangProvider lang={lang}>
    <MotionConfig reducedMotion="user">{children}</MotionConfig>
  </LangProvider>
)
