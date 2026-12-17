import { resolve } from 'node:path'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  build: {
    rolldownOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        about: resolve(import.meta.dirname, 'about.html'),
        skills: resolve(import.meta.dirname, 'skills.html'),
        projects: resolve(import.meta.dirname, 'projects.html'),
        education: resolve(import.meta.dirname, 'education.html'),
        contact: resolve(import.meta.dirname, 'contact.html'),
      },
    },
  },
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
})
