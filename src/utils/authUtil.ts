import { TOKEN_KEY } from '@/enums/CacheEnum'
import storageUtil from '@/utils/storageUtil'

export default {
  getToken() {
    const token = storageUtil.getLocalStorage(TOKEN_KEY)
    return token ? token.replaceAll('"', '') : token
  },
  setToken(value: any) {
    storageUtil.setLocalStorage(TOKEN_KEY, value)
  },
  removeToken() {
    storageUtil.removeLocalStorage(TOKEN_KEY)
  },
}
