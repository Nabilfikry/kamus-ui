'use client'
import { createContext, useContext, type ReactNode } from 'react'
import { translate, type Lang } from './lang'

const LangContext = createContext<Lang>('id')
export const LangProvider = ({ lang, children }: { lang: Lang; children: ReactNode }) => <LangContext value={lang}>{children}</LangContext>
export const useLang = () => useContext(LangContext)
export const useT = () => translate(useLang())
