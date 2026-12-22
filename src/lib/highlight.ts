import { createHighlighterCore } from 'shiki/core'
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript'

const highlighter = createHighlighterCore({
  langs: [import('@shikijs/langs/tsx')],
  themes: [import('@shikijs/themes/github-light-default'), import('@shikijs/themes/github-dark-default')],
  engine: createJavaScriptRegexEngine(),
})

export const highlight = async (code: string) =>
  (await highlighter).codeToHtml(code.trimEnd(), {
    lang: 'tsx',
    themes: { light: 'github-light-default', dark: 'github-dark-default' },
    defaultColor: false,
  })
