import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

function parseAllowedHosts(raw) {
  if (!raw) return []
  const trimmed = raw.trim()
  if (trimmed === 'true' || trimmed === '*') return true
  return trimmed
    .split(',')
    .map((host) => host.trim())
    .filter(Boolean)
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  const apiPort = env.PORT
  const proxyTarget = env.VITE_PROXY_TARGET || (apiPort ? `http://127.0.0.1:${apiPort}` : undefined)
  const devPort = env.VITE_PORT ? parseInt(env.VITE_PORT, 10) : undefined
  const allowedHosts = parseAllowedHosts(env.ALLOWED_HOSTS || env.VITE_ALLOWED_HOSTS)

  return {
    plugins: [react()],
    server: {
      ...(devPort ? { port: devPort } : {}),
      host: true,
      allowedHosts,
      ...(proxyTarget
        ? {
            proxy: {
              '/api': {
                target: proxyTarget,
                changeOrigin: true,
                secure: false,
              },
            },
          }
        : {}),
    },
    preview: {
      ...(devPort ? { port: devPort } : {}),
      host: true,
      allowedHosts,
    },
  }
})
