import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const versBack = {
  target: 'http://localhost:8081',
  configure: (proxy) => proxy.on('proxyReq', (req) => req.removeHeader('origin')),
  bypass: (req) => (req.headers.accept?.includes('text/html') ? req.url : undefined),
}

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: { '/api': versBack, '/authenticate': versBack, '/register': versBack },
  },
})
