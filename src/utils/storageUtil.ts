import objectUtil from '@/utils/objectUtil'

export default {
  /**
   * 储存数据到LocalStorage
   */
  setLocalStorage(key: string, val: any) {
    if (typeof val == 'string') {
      localStorage.setItem(key, val)
    } else {
      localStorage.setItem(key, JSON.stringify(val))
    }
  },
  /**
   * 从LocalStorage获取数据
   */
  getLocalStorage(key: string) {
    const value = localStorage.getItem(key) || ''
    if (!objectUtil.isJsonString(value)) {
      return value
    }
    return JSON.parse(value)
  },
  /**
   * 从LocalStorage移除数据
   */
  removeLocalStorage(key: string) {
    return localStorage.removeItem(key)
  },
  /**
   * 储存数据到SessionStorage
   */
  setSessionStorage(key: string, val: any) {
    if (typeof val == 'string') {
      sessionStorage.setItem(key, val)
    } else {
      sessionStorage.setItem(key, JSON.stringify(val))
    }
  },
  /**
   * 从SessionStorage获取数据
   */
  getSessionStorage(key: string) {
    const value = sessionStorage.getItem(key) || ''
    if (!objectUtil.isJsonString(value)) {
      return value
    }
    return JSON.parse(value)
  },
  /**
   * 从SessionStorage移除数据
   */
  removeSessionStorage(key: string) {
    return sessionStorage.removeItem(key)
  },
}
