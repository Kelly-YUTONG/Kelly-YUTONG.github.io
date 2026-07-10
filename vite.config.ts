import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Vite config. `base` supports project Pages (`/repo/`) or user site (`/`).
 * Set via env: `VITE_BASE=/yutong-ke-homepage/` or leave `/` for username.github.io.
 */
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE || '/',
})
