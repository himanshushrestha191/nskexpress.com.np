import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { sites } from './build/sites-vite-plugin.js'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves project sites from /weatherapp/. Other deployments
  // (local preview and OpenAI Sites) continue to use the domain root.
  base: process.env.GITHUB_ACTIONS ? '/weatherapp/' : '/',
  plugins: [react(), tailwindcss(), sites()],
})
