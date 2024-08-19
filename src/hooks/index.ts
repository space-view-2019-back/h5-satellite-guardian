import { getInfo, queryAuthedSatelliteGroup } from '@/api/sat-basic/UserModel'
import { useAppStore } from '@/store/modules/app'
import { useUserStore } from '@/store/modules/user'

/**
 * 项目初始化请求
 */
export const useInitApp = async () => {
  const app = useAppStore()
  const user = useUserStore()
  // 获取用户卫星星座信息
  const res = await queryAuthedSatelliteGroup()
  app.setSatelliteGroup(res.info)

  // 获取用户信息
  const userInfo = await getInfo()
  user.setUserInfo(userInfo.info)
}
