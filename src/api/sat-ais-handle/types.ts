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
