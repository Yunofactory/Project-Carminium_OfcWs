import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    host: true,
    port: 5173,
    strictPort: true,
    watch: {
      // 用轮询替代 OS 文件事件，避免 Windows 上 EBUSY: resource busy or locked
      usePolling: true,
      interval: 500,
      ignored: ['**/node_modules/**', '**/public/fonts/**'],
    },
  },
})
