import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/Login.vue'),
    meta: { noNeedLogin: true }
  },
  {
    path: '/',
    name: 'Layout',
    component: () => import('@/views/layout.vue'),
    redirect: { name: 'Home' },
    children: [
      {
        path: 'home',
        name: 'Home',
        component: () => import('@/views/home/index.vue'),
        redirect: { name: 'pageList' },
        children: [
          {
            path: 'page-list',
            name: 'pageList',
            component: () => import('@/views/home/page-list.vue')
          },
          {
            path: 'my-template',
            name: 'myTemplate',
            component: () => import('@/views/home/my-template.vue')
          },
          {
            path: 'page-data',
            name: 'pageData',
            component: () => import('@/views/home/page-data.vue')
          },
          {
            path: 'page-data-detail',
            name: 'pageDataDetail',
            component: () => import('@/views/home/page-data-detail.vue')
          },
          {
            path: 'template-list',
            name: 'templateList',
            component: () => import('@/views/home/template-list.vue')
          }
        ]
      },
      {
        path: 'editor',
        name: 'Editor',
        component: () => import('@/views/editor/Index.vue')
      }
    ]
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
