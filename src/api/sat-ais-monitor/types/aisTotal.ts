export interface cxwTotalData {
  startTime: string
  endTime: string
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

export interface savePushConfigData {
  satelliteId: string
  satName: string
  day: number
  count: number
  enable: boolean
}

export interface pushAisData {
  dataId: string | number
  resetPush: boolean
  pushChannel: '1' | '2' // 1，船讯网 2，瓯海星
}
