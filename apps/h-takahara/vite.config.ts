import { profileData } from '@portfolio/profile/vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [profileData(), tanstackStart({ prerender: { enabled: true, crawlLinks: true, failOnError: true } }), react()],
})
