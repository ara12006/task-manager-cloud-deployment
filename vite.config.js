import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Nama repo GitHub (harus sama dengan nama repo saat di-push) dipakai
// sebagai base path agar asset termuat benar di GitHub Pages project site.
const repoName = 'task-manager-cloud-deployment'

export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? `/${repoName}/` : '/',
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
    globals: true,
  },
}))
