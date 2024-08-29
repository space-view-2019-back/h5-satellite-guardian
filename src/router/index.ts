import type { App } from 'vue'
import { RouteRecordRaw, createRouter, createWebHashHistory } from 'vue-router'

export const Layout = () => import('@/layout/index.vue')

// 静态路由
export const constantRoutes: RouteRecordRaw[] = [
  {
    path: '/redirect',
    component: Layout,
    meta: { hidden: true },
    children: [
      {
        path: '/redirect/:path(.*)',
        component: () => import('@/views/redirect/index.vue'),
      },
    ],
  },

  {
    path: '/login',
    component: () => import('@/views/login/index.vue'),
    meta: { hidden: true },
  },
  {
    path: '/',
    name: '/',
    component: Layout,
    redirect: '/realTimeTelemetry',
    children: [
      {
        path: 'dashboard',
        component: () => import('@/views/dashboard/index.vue'),
        // 用于 keep-alive 功能，需要与 SFC 中自动推导或显式声明的组件名称一致
        // 参考文档: https://cn.vuejs.org/guide/built-ins/keep-alive.html#include-exclude
        name: 'Dashboard',
        meta: {
          title: 'dashboard',
          icon: 'homepage',
          affix: true,
          keepAlive: true,
        },
      },
      {
        path: 'realTimeTelemetry',
        name: 'realTimeTelemetry',
        component: () =>
          import('@/views/telemetry/realTimeTelemetry/index.vue'),
        meta: { hidden: true },
      },
      {
        path: 'dataCount',
        name: 'dataCount',
        component: () => import('@/views/dataCount/index.vue'),
        meta: {
          title: '数据统计',
          icon: 'homepage',
          affix: true,
          keepAlive: true,
          isDataPlatform: true,
        },
      },
      {
        path: 'CXWCount',
        name: 'CXWCount',
        component: () => import('@/views/CXWCount/index.vue'),
        meta: {
          title: 'CXW统计',
          icon: 'homepage',
          affix: true,
          keepAlive: true,
          isDataPlatform: true,
        },
      },
      {
        path: 'dataManagement',
        name: 'dataManagement',
        component: () => import('@/views/dataManagement/index.vue'),
        meta: {
          title: 'AIS数据统计',
          icon: 'homepage',
          affix: true,
          keepAlive: true,
          isDataPlatform: true,
        },
      },
      {
        path: 'dataPlatform',
        name: 'dataPlatform',
        component: () => import('@/views/dataPlatform/index.vue'),
        meta: {
          title: '数据平台',
          icon: 'homepage',
          affix: true,
          keepAlive: true,
          isDataPlatform: true,
        },
      },
      {
        path: '404',
        component: () => import('@/views/error-page/404.vue'),
        meta: { hidden: true },
      },
    ],
  },
]

/**
 * 创建路由
 */
const router = createRouter({
  history: createWebHashHistory(),
  routes: constantRoutes,
  // 刷新时，滚动条位置还原
  scrollBehavior: () => ({ left: 0, top: 0 }),
})

// 全局注册 router
export function setupRouter(app: App<Element>) {
  app.use(router)
}

/**
 * 重置路由
 */
export function resetRouter() {
  router.replace({ path: '/login' })
}

export default router
