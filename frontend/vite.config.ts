import react from '@vitejs/plugin-react'
import { defaultClientConditions, defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  resolve: {
    // Use @chess/shared's TypeScript source directly (no prebuild needed in dev).
    conditions: ['source', ...defaultClientConditions],
  },
  server: {
    // Forward API calls to the Fastify backend in dev.
    proxy: {
      '/api': 'http://localhost:8000',
    },
  },
})
