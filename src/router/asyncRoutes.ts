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
          icon: 'chart',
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
    meta: {
      title: '数据管理',
      icon: 'server',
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
  {
    path: '/vehicleMonitor',
    component: 'Layout',
    name: 'vehicleMonitor',
    meta: {
      title: '车辆监控',
      icon: 'server',
      isDataPlatform: true,
    },
    children: [
      {
        path: '',
        component: 'vehicleMonitor/index',
        name: 'vehicleMonitorIndex',
        meta: {
          title: '车辆监控',
          icon: 'server',
        },
      },
    ],
  },
]
