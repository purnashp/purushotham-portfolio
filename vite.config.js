import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: "/purushotham-portfolio/",
  plugins: [
    tailwindcss(),
  ],
})