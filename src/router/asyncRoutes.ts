import { RouteMeta } from 'vue-router'

interface RouteConfig {
  path: string
  component: string
  name: string
  redirect?: string
  meta: RouteMeta
  children?: RouteConfig[]
  iconSize?: string
  translateX?: string | number // 大小改动后 会有一点偏移
}

export const asyncRoutes: RouteConfig[] = [
  {
    path: '/dashboard',
    component: 'Layout',
    name: 'Dashboard',
    meta: {
      title: '首页',
      icon: 'home',
      iconSize: '16px',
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
      iconSize: '14px',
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
    path: '/dataPlatform',
    component: 'Layout',
    name: 'DataPlatform',
    meta: {
      title: '实时地图',
      icon: 'map',
      isDataPlatform: true,
    },
    children: [
      {
        path: '',
        component: 'dataPlatform/index',
        name: 'DataPlatformIndex',
        meta: {
          title: '实时地图',
          icon: 'map',
        },
      },
    ],
  },
  {
    path: '/dataCount',
    component: 'Layout',
    name: 'dataCount',
    meta: {
      title: '数据统计',
      icon: 'statistics',
      isDataPlatform: true,
    },
    children: [
      {
        path: '',
        component: 'dataCount/index',
        name: 'dataCountIndex',
        meta: {
          title: '数据统计',
          icon: 'statistics',
        },
      },
    ],
  },
  {
    path: '/CXWCount',
    component: 'Layout',
    name: 'CXWCount',
    meta: {
      title: '数据推送',
      icon: 'push',
      iconSize: '14px',
      isDataPlatform: true,
    },
    children: [
      {
        path: '',
        component: 'CXWCount/index',
        name: 'CXWCountIndex',
        meta: {
          title: '数据推送',
          icon: 'push',
        },
      },
    ],
  },
  {
    path: '/dataManagement',
    component: 'Layout',
    name: 'dataManagement',
    translateX: '-2',
    meta: {
      title: '数据管理',
      icon: 'server',
      iconSize: '14px',
      isDataPlatform: true,
    },
    children: [
      {
        path: '',
        component: 'dataManagement/index',
        name: 'dataManagementIndex',
        meta: {
          title: '数据管理',
          icon: 'server',
        },
      },
    ],
  },
]
