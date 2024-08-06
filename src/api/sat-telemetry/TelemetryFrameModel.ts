import axios from '@/utils/request'

import {
  queryFrameQualityDataQuery,
  queryFrameQualityDataRES,
  querySubscribeParamGroupRES,
  saveOrUpdateGroupQuery,
} from './types/TelemetryFrameModelTypes'

export const queryFrameQualityData = (data: queryFrameQualityDataQuery) => {
  return axios.post<queryFrameQualityDataRES>(
    `/sat-telemetry-consumer/telemetryFrame/queryFrameQualityData`,
    data
  )
}

/**
 * 新增或修改订阅组
 */
export const saveOrUpdateGroup = (data: saveOrUpdateGroupQuery) => {
  return axios.postJson<queryFrameQualityDataRES>(
    `/sat-basic/subscribe/batchSubscribe`,
    data
  )
}

/**
 * 获取可订阅分组
 */
export const querySubscribeGroup = (data: {
  satelliteId: string
  paramId: string
}) => {
  return axios.post<querySubscribeParamGroupRES[]>(
    `/sat-basic/subscribe/querySubscribeGroup`,
    data
  )
}

/**
 * 获取已订阅分组
 */
export const querySubscribeParamGroup = () => {
  return axios.post<{ [key: string]: querySubscribeParamGroupRES[] }>(
    `/sat-basic/subscribe/querySubscribeParamGroup`,
    {}
  )
}
