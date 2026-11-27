import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

// base: './' 让构建产物用相对路径，兼容 GitHub Pages 子路径部署
export default defineConfig({
  base: './',
  plugins: [vue(), tailwindcss()],
})
