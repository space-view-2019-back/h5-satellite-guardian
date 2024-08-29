import axios from '@/utils/request'

import {
  calcFileDetailData,
  gteCalcTotalData,
  gteCalcTotalRES,
} from './types/aisTotal'

/**
 * 按天聚合
 */
export const gteCalcTotalApi = (data: gteCalcTotalData) => {
  return axios.postJson<gteCalcTotalRES>(
    `/sat-ais-handle/aisTotal/calcTotal`,
    data
  )
}

/**
 * 文件消息详情
 */
export const calcFileDetailApi = (data: calcFileDetailData) => {
  return axios.postJson<gteCalcTotalRES>(
    `/sat-ais-handle/aisTotal/calcFileTotal`,
    data
  )
}

/**
 * 按消息统计聚合
 */
export const calcMsgTotalApi = (data: calcFileDetailData) => {
  return axios.postJson<gteCalcTotalRES>(
    `/sat-ais-handle/aisTotal/calcMsgTotal`,
    data
  )
}
