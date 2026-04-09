import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ProjectsView from '../views/ProjectsView.vue'
import ArtView from '../views/ArtView.vue'
import WritingView from '../views/WritingView.vue'
import TimelineView from '../views/TimelineView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/projects',
      name: 'projects',
      component: ProjectsView
    },
    {
      path: '/art',
      name: 'art',
      component: ArtView
    },
    {
      path: '/writing',
      name: 'writing',
      component: WritingView
    },
    {
      path: '/timeline',
      name: 'timeline',
      component: TimelineView
    }
  ]
})

export default router
