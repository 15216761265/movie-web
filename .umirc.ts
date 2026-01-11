import { defineConfig } from '@umijs/max';

export default defineConfig({
  antd: {},
  access: {},
  model: {},
  initialState: {},
  request: {},
  layout: {
    title: '@umijs/max',
  },
  tailwindcss: {},
  routes: [
    {
      path: '/',
      redirect: '/home',
    },
    {
      name: '首页',
      path: '/home',
      component: './Home',
    },
    {
      name: '待看清单',
      path: '/watchlist',
      component: '@/pages/Watchlist',
    },
    {
      path: '/lottery',
      component: '@/pages/Lottery',
    },
    {
      name: '电影详情',
      path: '/movie/:id',
      component: './MovieDetail',
    },
  ],
  define: {
    'process.env.TMDB_API_KEY': process.env.TMDB_API_KEY,
    'process.env.TMDB_BASE_URL': process.env.TMDB_BASE_URL,
    'process.env.TMDB_IMAGE_BASE_URL': process.env.TMDB_IMAGE_BASE_URL,
  },
  npmClient: 'pnpm',
  // msw: {},
  proxy: {
    '/api': {
      target: 'http://localhost:6868',
      changeOrigin: true,
      pathRewrite: { '^/api': '/api' },
    },
  },
});
