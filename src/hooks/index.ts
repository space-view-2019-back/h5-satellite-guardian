import { queryAuthedSatelliteGroup } from '@/api/sat-basic/UserModel'
import { useAppStore } from '@/store/modules/app'

/**
 * 项目初始化请求
 */
export const useInitApp = async () => {
  const app = useAppStore()
  // 获取用户卫星星座信息
  const res = await queryAuthedSatelliteGroup()
  console.log(app, 'app')
  app.setSatelliteGroup(res.info)
  console.log(res, 'useInitApp')
}
