export type queryFrameQualityDataQuery = {
  satelliteId?: string
  planId?: string
}

export type queryFrameQualityDataRES = {
  timeList: string[]
  rightCountList: number[]
  wrongCountList: number[]
  emptyCountList: number[]
}

export interface saveOrUpdateGroupQuery {
  id: string[]
  paramId: string
  satelliteId: string
  groupInfo: GroupInfo[]
}

interface GroupInfo {
  groupName: string
}

export interface querySubscribeParamGroupRES {
  id: string
  groupName: string
  userId: string
  satelliteId: string
  createTime: string
  params: Param[]
  subscribe: boolean
}

interface Param {
  id: string
  paraCode: string
  paraName: string
  paraLen: number
  paraOffset: number
  paraMask: string
  procDesc: string
  procId: number
  updateTime: number
  minValue: number
  maxValue: number
  satelliteId: string
  isCompareWithPrevious: boolean
  pkgId: string
  categoryType: number
  type: number
  pkgCode: string
  bitStart: number
  bitEnd: number
  maskedRightShiftNum: number
  needMask: boolean
  paraUnit?: string
}

export interface AuthedParamInfoQuery {
  paramInfo: string
  satelliteId: string
}

export interface AuthedParamInfoRES {
  id: string
  paraCode: string
  paraName: string
  pkgId: string
  customized: boolean
  procId: number
  procDesc: string
  type: number
  paraInfo: string
}

export interface ParamDataQueryQuery {
  satelliteId: string
  paramIds: string[]
  paramTypes: number[]
  timeType: number
  searchTimeRange: string[]
}

export interface ParamDataQueryRES {
  [key: string]: paramDataQueryItem[]
}

interface paramDataQueryItem {
  rawValue: string
  paramValue: number
  paramValueDetail: string
  delayFlag: boolean
  satelliteTime: string
  insertTime: string
  paramId: string
  satelliteId: string
  packageId: string
  paraCode: string
}
