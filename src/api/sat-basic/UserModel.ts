import axios from '@/utils/request'

import {
  queryAuthedParamGroupQuery,
  queryAuthedParamGroupRES,
  queryAuthedSatelliteGroupRES,
  userInfoRES,
} from './types/UserModelTypes'

/**
 * 获取用户拥有权限的遥测包信息和参数信息
 * @param satelliteId 卫星id,可为空
 * @param {Boolean} isQueryGroup 是否追加查询分组信息
 */
export const queryAuthedParamGroup = (data?: queryAuthedParamGroupQuery) => {
  return axios.post<queryAuthedParamGroupRES>(
    `/sat-basic/user/queryAuthedParamGroup`,
    data
  )
}

/**
 * 查询用户拥有权限的的星座卫星信息
 * @param menuId 可选，若传入，则传入对应页面用户拥有权限的星座卫星信息
 */
export const queryAuthedSatelliteGroup = (menuId = null) => {
  return axios.post<queryAuthedSatelliteGroupRES>(
    `/sat-basic/user/queryAuthedSatelliteGroup`,
    { menuId }
  )
}

/**
 * AIS 专用  查询用户拥有权限的的星座卫星信息
 * @param menuId 可选，若传入，则传入对应页面用户拥有权限的星座卫星信息
 */
export const aisAuthedSatelliteGroup = (menuId = null) => {
  return axios.post<queryAuthedSatelliteGroupRES>(
    `/sat-basic/user/queryAuthedSatelliteGroup`,
    { menuId, queryAis: true }
  )
}

/**
 * 获取当前登录用户的所有信息(id、userCode、nickname、roles、menus、permissions）
 */
export const getInfo = () => {
  return axios.post<userInfoRES>(`/space-fusion-basic/user/getUserDetail`, {})
}

/**
 * 获取验证码
 * @param mobile 手机号
 * @returns
 */
export const sendSmsCode = (mobile: string) => {
  return axios.post(`/sat-basic/user/sendSmsCode`, {
    mobile,
  })
}

/**
 * 阿里云验证码验证后发送短信验证码
 * @param mobile 手机号
 * @param captchaVerifyParam 阿里云验证码验签参数
 * @returns
 */
export const reCaptcha = (mobile: string, googleResponse: string) => {
  return axios.postJson<string>(`/space-fusion-basic/user/reCaptcha`, {
    mobile,
    googleResponse,
  })
}

/**
 * 获取验证码
 * @param mobile 手机号
 * @param smsCode 验证码
 * @returns
 */
export const doLoginByMobile = (
  mobile: string,
  smsCode: string,
  authCode: string
) => {
  return axios.postJson<{ token: string }>(
    `/space-fusion-basic/user/loginByMobile`,
    {
      mobile,
      smsCode,
      authCode,
    }
  )
}
