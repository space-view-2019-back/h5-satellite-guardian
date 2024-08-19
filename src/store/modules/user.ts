import { userInfoRES } from '@/api/sat-basic/types/UserModelTypes'
import { TOKEN_KEY } from '@/enums/CacheEnum'
import { resetRouter } from '@/router'
import { store } from '@/store'

export const useUserStore = defineStore('user', () => {
  const userInfo = ref<userInfoRES>()
  const setUserInfo = (_userInfo: userInfoRES) => {
    userInfo.value = _userInfo
  }

  /**
   * 登录
   */
  function login() {
    return new Promise<void>((resolve) => {
      localStorage.setItem(TOKEN_KEY, 'fakeToken')
      resolve()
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
