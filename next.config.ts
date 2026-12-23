import { execFile } from 'node:child_process'
import { watch } from 'node:fs'
import type { NextConfig } from 'next'
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants'

const config: NextConfig = {
  experimental: { globalNotFound: true },
  poweredByHeader: false,
  reactStrictMode: true,
}

export default (phase: string) => {
  if (phase === PHASE_DEVELOPMENT_SERVER) {
    // Isi diubah saat server dev berjalan: buat ulang datanya.
    let timer: NodeJS.Timeout
    watch('src/content', { recursive: true }, () => {
      clearTimeout(timer)
      timer = setTimeout(() => execFile(process.execPath, ['scripts/generate.ts'], (_, __, error) => error && console.error(error)), 150)
    }).unref()
  }
  return config
}
