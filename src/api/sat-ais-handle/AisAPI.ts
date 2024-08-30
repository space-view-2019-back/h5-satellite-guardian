import axios from '@/utils/request'

import { SearchResult, ShipDetails, ShipInfo } from './types'

export default class AisAPI {
  /**
   * 查询船舶总数
   */
  static shipTotal() {
    return axios.get<string>(`/sat-ais-handle/voyageData/pointTotal`, {})
  }
  /**
   * 搜索框检索
   */
  static queryShip(item: string) {
    return axios.post<SearchResult[]>(`/sat-ais-handle/voyageData/queryShip`, {
      item,
    })
  }
  /**
   * 船只信息
   */
  static shipInfo(mmsi: string) {
    return axios.post<ShipDetails>(`/sat-ais-handle/voyageData/shipInfo`, {
      mmsi,
    })
  }
  /**
   * 区域船只
   * @ldPoint 左下角经纬度
   * @ruPoint 右上角经纬度
   * @zoom 缩放等级
   */
  static queryAreaShip(
    ldPoint: [number, number],
    ruPoint: [number, number],
    zoom: number
  ) {
    return axios.postJson<ShipInfo[]>(`/sat-ais-handle/voyageData/queryArea`, {
      ldPoint,
      ruPoint,
      zoom,
    })
  }
}
