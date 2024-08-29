export interface gteCalcTotalData {
  startTime: string
  endTime: string
  satelliteIds: string[] | null
}

export interface gteCalcTotalRES {
  labelList: string[]
  detailList: DetailList[]
}

interface DetailList {
  keyName: string
  keyId: string
  receiveInfoVoList: ReceiveInfoVoList[]
}

interface ReceiveInfoVoList {
  name: string
  value: number
}

export interface calcFileDetailData {
  satelliteId: string
  date: string
}
