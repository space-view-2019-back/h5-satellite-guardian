import axios from '@/utils/request'

import {
  calcFileDetailData,
  cxwTotalData,
  gteCalcTotalRES,
  pushAisData,
  savePushConfigData,
} from './types/aisTotal'

/**
 * 推送总计
 */
export const cxwTotalApi = (data: cxwTotalData) => {
  return axios.postJson<gteCalcTotalRES>(
    `/sat-ais-monitor/aisPush/cxwTotal`,
    data
  )
}

/**
 * 推送详情
 */
export const cxwTotalDtlApi = (data: calcFileDetailData) => {
  return axios.postJson<gteCalcTotalRES>(
    `/sat-ais-monitor/aisPush/cxwTotalDtl`,
    data
  )
}

/**
 * AIS文件列表查询
 */
export const aisFileListApi = (data: any) => {
  return axios.postJson<any>(`/sat-ais-monitor/aisHistory/listPage`, data)
}

/**
 * 监控配置显示
 */
export const getPushConfigApi = () => {
  return axios.get<any>(`/sat-ais-monitor/aisPush/showPushConfig`, {})
}

/**
 * 配置保存
 */
export const savePushConfigApi = (data: {
  detailConfigList: savePushConfigData[]
}) => {
  return axios.postJson<any>(`/sat-ais-monitor/aisPush/setPushConfig`, data)
}

/**
 * 船讯网TCP状态
 */
export const validTcpApi = () => {
  return axios.get<any>(`/sat-ais-monitor/aisData/validTcp`, {})
}

/**
 * AIS 解析详情
 */
export const aisParseDetail = (historyId: string) => {
  return axios.post<any>(`/sat-ais-monitor/aisHistory/aisParseDetail`, {
    historyId,
  })
}

/**
 * 下载地址获取
 */
export const getDownloadUrlApi = (dataId: string) => {
  return axios.post<any>(`/sat-ais-monitor/aisHistory/getDownloadUrl`, {
    dataId,
  })
}

/**
 * 上传文件
 */
export const uploadFileApi = (
  data: any,
  cancelCallback?: (cancel: () => void) => void
) => {
  return axios.postFile<any>(
    `/sat-ais-monitor/aisData/pushByRemoteFile`,
    data,
    cancelCallback
  )
}

/**
 * AIS报文推送
 */
export const pushAisApi = (data: pushAisData) => {
  return axios.postJson<any>(`/sat-ais-monitor/aisPush/push`, data)
}
