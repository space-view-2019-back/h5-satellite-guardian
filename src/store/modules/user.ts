import { RouteVO } from '@/api/menu'
import { doLoginByMobile } from '@/api/sat-basic/UserModel'
import { getInfo } from '@/api/sat-basic/UserModel'
import { userInfoRES } from '@/api/sat-basic/types/UserModelTypes'
import { TOKEN_KEY } from '@/enums/CacheEnum'
import { resetRouter } from '@/router'
import router from '@/router'
import { asyncRoutes } from '@/router/asyncRoutes'
import { store, usePermissionStore } from '@/store'
import { RouteRecordRaw } from 'vue-router'

export const useUserStore = defineStore('user', () => {
  const userInfo = ref<userInfoRES>()
  const setUserInfo = (_userInfo: userInfoRES) => {
    userInfo.value = _userInfo
  }

  /**
   * 登录
   */
  function login(mobile: string, smsCode: string, authCode: string) {
    return new Promise<void>((resolve, reject) => {
      doLoginByMobile(mobile, smsCode, authCode)
        .then(async (res) => {
          localStorage.setItem(TOKEN_KEY, res.info as unknown as string)
          await getUserInfo()
          const dynamicRoutes = usePermissionStore().transformRoutes(
            asyncRoutes as RouteVO[]
          )
          dynamicRoutes.forEach((route: RouteRecordRaw) =>
            router.addRoute(route)
          )
          resolve()
        })
        .catch((err) => {
          console.log(err)
          reject(err)
        })
    })
  }

  // 获取信息
  async function getUserInfo() {
    return new Promise<userInfoRES>((resolve, reject) => {
      getInfo()
        .then((data) => {
          if (!data) {
            reject('Verification failed, please Login again.')
            return
          }
          setUserInfo(data.info)
          resolve(data.info)
        })
        .catch((error) => {
          reject(error)
        })
    })
  }

  // user logout
  function logout() {
    return new Promise<void>((resolve) => {
      localStorage.setItem(TOKEN_KEY, '')
      location.reload() // 清空路由
      resolve()
    })
  }

  // remove token
  function resetToken() {
    console.log('resetToken')
    return new Promise<void>((resolve) => {
      localStorage.setItem(TOKEN_KEY, '')
      resetRouter()
      resolve()
    })
  }

  return {
    login,
    logout,
    resetToken,
    userInfo,
    setUserInfo,
    getUserInfo,
  }
})

/**
 * 用于在组件外部（如在Pinia Store 中）使用 Pinia 提供的 store 实例。
 * 官方文档解释了如何在组件外部使用 Pinia Store：
 * https://pinia.vuejs.org/core-concepts/outside-component-usage.html#using-a-store-outside-of-a-component
 */
export function useUserStoreHook() {
  return useUserStore(store)
}
