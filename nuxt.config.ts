export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  // swiper element webcomponent 読み込み
  vue: {
    compilerOptions: {
      isCustomElement: (tag) => /^(swiper|swiper-slide|swiper-container)$/.test(tag),
    },
  },

  nitro: {
    prerender: {
      // 検索ページ（クエリパラメータ付き含む）の事前生成を対象外にする
      ignore: [
        '/search',
        '/Search',
        '/nomad-cafe-info/search',
        '/nomad-cafe-info/Search',
      ],
    },
  },

  // Vite 8 と既存 Tailwind CSS v3 の CSS minify 互換性を保つ
  vite: {
    build: {
      cssMinify: 'esbuild',
    },
    optimizeDeps: {
      include: [
        '@vue/devtools-core',
        'swiper/modules',
        'swiper/vue',
        'zod',
      ],
    },
  },

  hooks: {
    // @nuxt/vite-builder が内部付与する旧 css.devSourcemap を Vite 8 推奨の dev.sourcemap.css へ移行
    'vite:extendConfig'(viteConfig) {
      const cssOpts = viteConfig.css as Record<string, unknown> | undefined
      if (cssOpts && 'devSourcemap' in cssOpts) {
        const enabled = Boolean(cssOpts.devSourcemap)
        delete cssOpts.devSourcemap

        const rawConfig = viteConfig as Record<string, unknown>
        const currentDev = (rawConfig.dev as Record<string, unknown> | undefined) ?? {}
        const currentSourcemap = currentDev.sourcemap

        if (typeof currentSourcemap !== 'boolean') {
          rawConfig.dev = {
            ...currentDev,
            sourcemap: {
              ...((currentSourcemap as Record<string, unknown> | undefined) ?? {}),
              css: enabled,
            },
          }
        }
      }
    },
  },

  runtimeConfig: {
    // サーバーサイドでのみアクセス可能（ブラウザには露出しない）
    geminiApiKey: process.env.GEMINI_API_KEY || '',
  },

  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxt/image',
    '@nuxt/fonts',
  ],

  routeRules: {
    '/': { prerender: true },
    '/search': { swr: 3600 },
  },

  image: {
    domains: ['images.unsplash.com'],
    quality: 80,
    format: ['avif', 'webp'],
  },

  tailwindcss: {
    exposeConfig: true,
    viewer: false,
  },

  postcss: {
    plugins: {
      'tailwindcss/nesting': false,
    },
  },

  css: [
    '@/app/assets/css/main.css',
    'swiper/css',
    'swiper/css/navigation',
    'swiper/css/pagination',
  ],

  srcDir: '.',

  app: {
    baseURL: '/',
    head: {
      title: 'Nomad Cafe Info - 在宅ワーカー向けカフェ検索アプリ',
      htmlAttrs: {
        lang: 'ja',
      },
      meta: [
        {
          name: 'description',
          content:
            '在宅ワーカー・ノマドワーカー向けに、Wi-Fi・電源・一人席など作業環境が整った厳選パートナーカフェを検索できるWebアプリ。現在営業中の店舗や自然文AI検索に対応。',
        },
        { property: 'og:site_name', content: 'Nomad Cafe Info' },
        { property: 'og:type', content: 'website' },
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon-96x96.png', sizes: '96x96' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'shortcut icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
      ],
    },
  },
})
