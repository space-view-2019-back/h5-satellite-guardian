import { RouteMeta } from 'vue-router'

interface RouteConfig {
  path: string
  component: string
  name: string
  redirect?: string
  meta: RouteMeta
  children?: RouteConfig[]
}

export const asyncRoutes: RouteConfig[] = [
  {
    path: '/dashboard',
    component: 'Layout',
    name: 'Dashboard',
    meta: {
      title: '首页',
      icon: 'home',
      show: true,
    },
    children: [
      {
        path: '',
        component: 'dashboard/index',
        name: 'DashboardIndex',
        meta: {
          title: '首页',
          icon: 'home',
        },
      },
    ],
  },
  {
    path: '/telemetry',
    component: 'Layout',
    redirect: '/telemetry/realTimeTelemetry',
    name: 'Telemetry',
    meta: {
      title: '卫星遥测',
      icon: 'chart',
    },
    children: [
      {
        path: 'realTimeTelemetry',
        component: 'telemetry/realTimeTelemetry/index',
        name: 'realTimeTelemetry',
        meta: {
          title: '实时遥测',
          icon: 'system',
        },
      },
      {
        path: 'realTimeTelemetry2',
        component: 'telemetry/realTimeTelemetry/index',
        name: 'realTimeTelemetry2',
        meta: {
          title: '实时遥测2',
          icon: 'system',
        },
      },
    ],
  },
  {
    path: '/test',
    component: 'Layout',
    redirect: '/test/realTimeTelemetry',
    name: 'Test',
    meta: {
      title: '测试',
      icon: 'chart',
    },
    children: [
      {
        path: 'realTimeTelemetry',
        component: 'telemetry/realTimeTelemetry/index',
        name: 'test1',
        meta: {
          title: '测试1',
          icon: 'system',
        },
      },
      {
        path: 'realTimeTelemetry2',
        component: 'telemetry/realTimeTelemetry/index',
        name: 'test2',
        meta: {
          title: '测试2',
          icon: 'system',
        },
      },
    ],
  },
  {
    path: '/dataPlatform',
    component: 'Layout',
    name: 'DataPlatform',
    meta: {
      title: '数据平台',
      icon: 'home',
      isDataPlatform: true,
    },
    children: [
      {
        path: '',
        component: 'dataPlatform/index',
        name: 'DataPlatformIndex',
        meta: {
          title: '数据平台',
          icon: 'home',
        },
      },
    ],
  },
]
