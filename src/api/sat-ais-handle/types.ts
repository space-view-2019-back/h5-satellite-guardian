export interface AreaShip {
  ldPoint?: [number, number]
  rdPoint?: [number, number]
  zoom?: number
  geom?: string
  slStart?: number | null
  slEnd?: number | null
  stList?: number[]
  moored?: boolean
  dest?: string
}

export interface ShipInfo {
  lat: number
  lng: number
  mmsi: string
  td: number
  st: string
  sn: string
}

export interface ShipDetails extends ShipInfo {
  id: string
  mmsi: string
  imo: string
  shipName: string
  callSign: string
  shipType: number
  length: number | string
  width: number | string
  draught: number | string
  eta: string
  destination: string
  createTime: string
  timestamp: string
}

export interface SearchResult {
  mmsi: string
  value: string
  desc: string
  type: string
  shipType: number
}

export interface TrackNode {
  timestamp: string
  ss: number
  lat: number
  lon: number
  td: number
  // 下面为自定义属性
  isDashToNextPoint?: boolean
  distanceToNextPoint?: number
  distanceFromStartingPoint?: string
  rotationAngle?: number
  timeToNextPoint?: number // 与下一个点的秒差
  diffInSecondsFromStart?: number // 与起始点的秒差
  speedToNextPoint?: number // 距离下一个点的平均速度m/s
}

export interface TransformTrackNode {
  isDash: boolean
  list: TrackNode[]
}

export interface TrackResult {
  lat: number
  lon: number
  timestamp: string
  td: number //  航迹向
  ss: number //  航速
}
// export type DayTotal = Omit<ShipInfo, 'st' | 'sn'> &
//   Partial<Pick<ShipInfo, 'st' | 'sn'>>
export interface DayTotal {
  lat: number
  lng: number
  mmsi: string
  td: number
  st?: string
  sn?: string
}
