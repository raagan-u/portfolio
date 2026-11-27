import { createRouter, createWebHistory } from 'vue-router';
import Home from './pages/Home.vue';
import FromH from './pages/FromH.vue';

const routes = [
  { path: '/', component: Home },
  { path: '/fromh', component: FromH },
  { path: '/about', redirect: '/#about' },
  { path: '/projects', redirect: '/#work' },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition;
    if (to.hash) return { el: to.hash, behavior: 'smooth' };
    return { top: 0 };
  },
});

export default router;
