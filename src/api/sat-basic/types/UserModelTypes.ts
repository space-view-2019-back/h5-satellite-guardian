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
  cIds: string[]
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

export interface userInfoRES {
  id: string
  username: string
  nickname: string
  password: string
  gender: number
  source: string
  mobile: string
  telephone: string
  email: string
  department: string
  position: string
  createTime: string
  lastLoginTime: string
  status: number
  satellites: string
  roleIds: string[]
  menuTrees: MenuTree[]
  menuResources: MenuResource[]
  routers: Router[]
  onLine: boolean
}

interface Router {
  name: string
  path: string
  component: string
  meta?: Meta
  redirect?: string
  children?: Child2[]
}

interface Child2 {
  name: string
  path: string
  component: string
  meta: Meta2
}

interface Meta2 {
  satelliteRelated: boolean
  menuId: string
  resourceCodeMap: ResourceCodeMap2
}

interface ResourceCodeMap2 {
  [key: string]: number
}

interface Meta {
  satelliteRelated: boolean
  menuId: string
  resourceCodeMap: ResourceCodeMap
}

interface ResourceCodeMap {
  display: number
  TcpControl?: number
}

interface MenuResource {
  id: string
  menuId: string
  name: string
  code: string
  sort: number
  require: boolean
  satelliteId: string
  resourceCode: string
  interfaceUrl?: string
}

interface MenuTree {
  id: string
  parentId: string
  name: string
  url?: string
  component?: string
  sort: number
  icon: string
  hidden: boolean
  status: boolean
  external: boolean
  satelliteRelated: boolean
  layoutContent: boolean
  children: Child[]
  parentIds: any[]
  type: number
}

interface Child {
  id: string
  parentId: string
  name: string
  url: string
  component: string
  sort: number
  icon: string
  hidden: boolean
  status: boolean
  external: boolean
  satelliteRelated: boolean
  layoutContent: boolean
  children: any[]
  parentIds: any[]
  type: number
}

/**
 * 卫星参数级联选择对象
 */
export interface SatelliteParamCascadeSelect {
  label: string
  key: string
  cIds: string[]
  children: { label: string; key: string; id: string }[]
}
