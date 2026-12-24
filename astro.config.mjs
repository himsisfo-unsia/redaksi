import react from '@astrojs/react'
import { defineConfig } from 'astro/config'


export default defineConfig({
  output: 'static',
  base: process.env.BASE_PATH || '/',
  server: { port: 4322 },
  vite: { resolve: { noExternal: ['@himsisfo/ui'] } },
  integrations: [react()],
})
