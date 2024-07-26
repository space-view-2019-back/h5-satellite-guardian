export type queryAuthedParamGroupQuery = {
  satelliteId?: string
  isQueryGroup?: boolean
  showParamIdMapping?: boolean
}

export type queryAuthedSatelliteGroupRES = {
  [key: string]: Satellite[]
}

export interface Satellite {
  id: string
  cnName: string
  enName: string
  catalogNumber: string
  stationCatalogNumber: string
  labelName: string
  status: boolean
  launchTime: string
  expInfo: string
  delayOffsetRange: string
  constellationId: string
  alias: string
  orbitDip: string
  orbitHeight: string
  signCode: string
  instructionXorKey: string
  instructionMethodCodeMap: string
  handleDataConfig: string
  codeRateConfig: string
  periodNumOffset: number
  systemConfig: string
  error: boolean
  frameParseConfig: string
  frameType: number
  sort: number
  constellation: string
  stationCount: string
  robotCount: string
  outAssistData: boolean
  regularFrameParseConfig: RegularFrameParseConfig
}

interface RegularFrameParseConfig {
  frameRegex: string
  checkSumDataType: string
  satelliteTimeBaseTime: string
  frameByteLen: number
  frameHeader: string
  identifier: string
  frameMatchIdentifier: string
  fixedPackageDataByteStart: number
  fixedPackageDataByteLen: number
  frameCountByteStart: number
  frameCountByteLen: number
  firstPackageHeaderPointerByteStart: number
  firstPackageHeaderPointerByteLen: number
  dataByteStart: number
  dataByteLen: number
  checksumByteStart: number
  checksumByteLen: number
}

export interface queryAuthedParamGroupRES {
  [key: string]: { [key: string]: queryAuthedParamGroupItem[] }
}
export interface queryAuthedParamGroupItem {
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
