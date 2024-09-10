import axios from '@/utils/request'

import {
  AreaShip,
  DayTotal,
  SearchResult,
  ShipDetails,
  ShipInfo,
  TrackResult,
} from './types'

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
   * @geom 区域json
   * @slStart 船只长度-开始
   * @slEnd  船只长度-结束
   * @stList 船只类型列表
   * @moored 船只状态 停靠传 true
   * @dest 目的地 string
   */
  static queryAreaShip(query: AreaShip) {
    return axios.postJson<ShipInfo[]>(
      `/sat-ais-handle/voyageData/queryArea`,
      query
    )
  }
  /**
   * 轨迹查询
   */
  static searchTrack(mmsi: string, startDate: string, endDate: string) {
    return axios.postJson<TrackResult[]>(
      `/sat-ais-handle/voyageData/searchTrack`,
      {
        mmsi,
        startDate,
        endDate,
      }
    )
  }
  /**
   * 每日统计
   */
  static dayTotal(satelliteId: string, date: string) {
    return axios.postJson<DayTotal[]>(`/sat-ais-handle/voyageData/dayTotal`, {
      satelliteId,
      date,
    })
  }
}
