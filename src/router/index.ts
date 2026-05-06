import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { title: 'My Todos' },
    },
    {
      path: '/todos/:id',
      name: 'todo-detail',
      component: () => import('@/views/TodoDetailView.vue'),
      meta: { title: 'Todo Detail' },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue'),
      meta: { title: '404 – Not Found' },
    },
  ],
  scrollBehavior(_to, _from, savedPosition) {
    return savedPosition ?? { top: 0 }
  },
})

router.afterEach((to) => {
  document.title = `${String(to.meta.title ?? 'Todo App')} | Vue Todo`
})

export default router
