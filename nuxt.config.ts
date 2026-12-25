export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  typescript: {
    serverTsConfig: {
      // Nuxt 从 .nuxt/ 解析路径，Node 测试与服务端共用类型配置。
      include: ['../tests/**/*.test.ts'],
      compilerOptions: { types: ['node'] },
    },
  },
  css: ['~/assets/main.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'zh-CN' },
      title: '信大食堂订餐',
      link: [{ rel: 'icon', href: '/hearth.svg', type: 'image/svg+xml' }],
    },
  },
})
