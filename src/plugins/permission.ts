import { RouteVO } from '@/api/menu'
import { TOKEN_KEY } from '@/enums/CacheEnum'
import router from '@/router'
import { asyncRoutes } from '@/router/asyncRoutes'
import { useAppStore, usePermissionStore, useUserStore } from '@/store'
import NProgress from '@/utils/nprogress'
import {
  NavigationGuardNext,
  RouteLocationNormalized,
  RouteRecordRaw,
} from 'vue-router'

export function setupPermission() {
  // 白名单路由
  const whiteList = ['/login']

  router.beforeEach(async (to, from, next) => {
    NProgress.start()
    const hasToken = localStorage.getItem(TOKEN_KEY)
    if (hasToken) {
      if (to.path === '/login') {
        // 如果已登录，跳转到首页
        next({ path: '/' })
        NProgress.done()
      } else {
        const userStore = useUserStore()
        // 如果是登录页来的
        if (from.path === '/login') {
          // 获取卫星星座信息
          // await useAppStore().getSatelliteGroup()
          // 获取Ais卫星星座信息
          // await useAppStore().getAisSatelliteGroup()
        }
        if (userStore.userInfo) {
          if (to.matched.length === 0) {
            next(from.name ? { name: from.name } : '/404')
          } else {
            // 如果路由参数中有 title，覆盖路由元信息中的 title
            const title =
              (to.params.title as string) || (to.query.title as string)
            if (title) {
              to.meta.title = title
            }
            next()
          }
        } else {
          const permissionStore = usePermissionStore()
          try {
            // 获取用户信息
            await userStore.getUserInfo()
            // 获取卫星星座信息
            // await useAppStore().getSatelliteGroup()
            // 获取Ais卫星星座信息
            // await useAppStore().getAisSatelliteGroup()

            // 添加动态路由
            const dynamicRoutes = permissionStore.transformRoutes(
              asyncRoutes as RouteVO[]
            )
            dynamicRoutes.forEach((route: RouteRecordRaw) =>
              router.addRoute(route)
            )
            next({ ...to, replace: true })
          } catch (error) {
            // 移除 token 并重定向到登录页，携带当前页面路由作为跳转参数
            await userStore.resetToken()
            redirectToLogin(to, next)
            NProgress.done()
          }
        }
      }
    } else {
      // 未登录
      if (whiteList.includes(to.path)) {
        next() // 在白名单，直接进入
      } else {
        // 不在白名单，重定向到登录页
        redirectToLogin(to, next)
        NProgress.done()
      }
    }
  })

  router.afterEach(() => {
    NProgress.done()
  })
}

/** 重定向到登录页 */
function redirectToLogin(
  to: RouteLocationNormalized,
  next: NavigationGuardNext
) {
  const params = new URLSearchParams(to.query as Record<string, string>)
  const queryString = params.toString()
  const redirect = queryString ? `${to.path}?${queryString}` : to.path
  next(`/login?redirect=${encodeURIComponent(redirect)}`)
}
