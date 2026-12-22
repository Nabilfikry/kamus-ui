import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'motion/react'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { Layout } from './components/layout'
import { NotFound, RouteError } from './pages/not-found'
import './index.css'

// Judul statis hanya untuk mesin pencari; setelah ini React yang mengaturnya.
document.querySelectorAll('[data-static]').forEach((el) => el.remove())

const router = createBrowserRouter([
  { path: 'pratinjau/:slug', lazy: async () => ({ Component: (await import('./pages/preview')).Preview }) },
  {
    Component: Layout,
    children: [
      {
        ErrorBoundary: RouteError,
        children: [
          { index: true, lazy: async () => ({ Component: (await import('./pages/home')).Home }) },
          { path: 'docs', lazy: async () => ({ Component: (await import('./pages/docs-index')).DocsIndex }) },
          { path: 'docs/:slug', lazy: async () => ({ Component: (await import('./pages/doc')).DocPage }) },
          { path: 'galeri', lazy: async () => ({ Component: (await import('./pages/gallery')).Gallery }) },
          { path: 'playground/:slug?', lazy: async () => ({ Component: (await import('./pages/playground')).Playground }) },
          { path: 'istilah', lazy: async () => ({ Component: (await import('./pages/glossary')).Glossary }) },
          { path: 'istilah/:slug', lazy: async () => ({ Component: (await import('./pages/term')).TermPage }) },
          { path: 'sumber', lazy: async () => ({ Component: (await import('./pages/sources')).Sources }) },
          { path: 'prompt', lazy: async () => ({ Component: (await import('./pages/prompts')).Prompts }) },
          { path: 'suara', lazy: async () => ({ Component: (await import('./pages/sounds')).Sounds }) },
          { path: '*', Component: NotFound },
        ],
      },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <RouterProvider router={router} />
    </MotionConfig>
  </StrictMode>,
)
