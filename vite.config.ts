import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { createAuthMiddleware } from './server/authMiddleware'

function authServerPlugin(mode: string): Plugin {
  const env = loadEnv(mode, process.cwd(), '')
  const config = {
    adminEmail: env.ADMIN_EMAIL || process.env.ADMIN_EMAIL || '',
    adminPassword: env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD || '',
    authSecret: env.AUTH_SECRET || process.env.AUTH_SECRET || '',
    isProduction: mode === 'production' && process.env.NODE_ENV === 'production',
  }

  return {
    name: 'fernwood-auth-middleware',
    configureServer(server) {
      server.middlewares.use(createAuthMiddleware(config))
    },
    configurePreviewServer(server) {
      server.middlewares.use(createAuthMiddleware(config))
    },
  }
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), authServerPlugin(mode)],
}))

