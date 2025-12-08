import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/HomeView.vue')
    },
    {
      path: '/assessment',
      name: 'assessment',
      component: () => import('../views/AssessmentView.vue')
    },
    {
      path: '/result/:resultId',
      name: 'result',
      component: () => import('../views/ResultView.vue'),
      props: true
    },
    {
      path: '/scenario/:scenarioId',
      name: 'scenario',
      component: () => import('../views/ScenarioView.vue'),
      props: true
    },
    {
      path: '/scenario-result/:resultId',
      name: 'scenario-result',
      component: () => import('../views/ScenarioResultView.vue'),
      props: true
    },
    {
      path: '/history',
      name: 'history',
      component: () => import('../views/HistoryView.vue')
    }
  ]
})

export default router