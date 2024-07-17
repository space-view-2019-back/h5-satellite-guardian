import axios from '@/utils/request'

import {
  queryAuthedParamGroupQuery,
  queryAuthedParamGroupRES,
  queryAuthedSatelliteGroupRES,
} from './types/UserModelTypes'

/**
 * 获取用户拥有权限的遥测包信息和参数信息
 * @param satelliteId 卫星id,可为空
 * @param {Boolean} isQueryGroup 是否追加查询分组信息
 */
export const queryAuthedParamGroup = (
  data?: queryAuthedParamGroupQuery
): Promise<ResponseData<queryAuthedParamGroupRES>> => {
  return axios.post(`/sat-basic/user/queryAuthedParamGroup`, data)
}

/**
 * 查询用户拥有权限的的星座卫星信息
 * @param menuId 可选，若传入，则传入对应页面用户拥有权限的星座卫星信息
 */
export const queryAuthedSatelliteGroup = (
  menuId = null
): Promise<ResponseData<queryAuthedSatelliteGroupRES>> => {
  return axios.post(`/sat-basic/user/queryAuthedSatelliteGroup`, { menuId })
}
