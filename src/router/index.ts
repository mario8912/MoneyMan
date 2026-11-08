import { createRouter, createWebHistory } from 'vue-router'
import NotFound from '../views/NotFoundView.vue'
import Login from '../views/LogInView.vue'

const paths = [
  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFound },
  { path: '/', name: 'login', component: Login },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: paths,
})

export default router
