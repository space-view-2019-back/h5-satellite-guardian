import axios from '@/utils/request'

import {
  AuthedParamInfoQuery,
  AuthedParamInfoRES,
  ParamDataQueryQuery,
  ParamDataQueryRES,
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

/**
 * 跨包查询
 * @param ("paramInfo") String
 * @param ("satelliteId") String
 */
export const queryAuthedParamInfo = (data: AuthedParamInfoQuery) => {
  return axios.post<AuthedParamInfoRES[]>(
    `/sat-basic/user/queryAuthedParamInfo`,
    data
  )
}

/**
 * 遥测参数查询
 * @param satelliteId  卫星id
 * @param paramIds  参数id数组
 * @param paramTypes  1-实时数据 2-延时数据 3-CAN实时数据 4-CAN延时数据
 * @param timeType  查询时间类型 1-星上时间 2-插入时间
 * @param searchTimeRange  查询时间范围
 */
export const paramDataQuery = (data: ParamDataQueryQuery) => {
  return axios.postJson<ParamDataQueryRES[]>(
    `/sat-telemetry/paramData/query`,
    data
  )
}
