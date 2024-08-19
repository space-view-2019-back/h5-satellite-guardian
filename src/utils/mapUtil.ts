import * as L from 'leaflet'
import { BaseMapEnum } from '@/enums/BaseMapEnum'
import '@/utils/leaflet.shpfile.js'
import '@/utils/shp'
import '@geoman-io/leaflet-geoman-free'
import '@geoman-io/leaflet-geoman-free/dist/leaflet-geoman.css'
import { Map as LMap, TileLayer } from 'leaflet'
import 'leaflet-bing-layer'
import 'leaflet-kml'
import 'leaflet-providers/leaflet-providers'
import 'leaflet/dist/leaflet.css'

// const osm = L.tileLayer('http://{s}.tile.osm.org/{z}/{x}/{y}.png', {
//   attribution: '&copy; <a href="http://osm.org/copyright">OpenStreetMap</a>',
// })

const bingMapsKey =
  'AhzYGR4UaEPxePcDcG1g8ZpvUV4xoespdD_LydN9oh0S9XAgMfE8jEzrem1WxTxU'

const baseMaps: Record<BaseMapEnum, TileLayer | null> = {
  Vector: null,
  VectorWithLabel: L.tileLayer(
    'https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.{ext}?api_key=bf00b8c5-22f3-4fc7-b199-6f1eb27bfbac&labels=true',
    {
      minZoom: 0,
      maxZoom: 20,
      ext: 'png',
      attribution:
        '&copy; <a href="https://www.stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://openmaptiles.org/" target="_blank">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    } as L.TileLayerOptions
  ),
  SatelliteWithLabel: L.tileLayer.bing({
    bingMapsKey,
    imagerySet: 'AerialWithLabelsOnDemand',
    culture: 'zh-Hans',
    maxZoom: 19,
  }),
  Satellite: L.tileLayer.bing({
    bingMapsKey,
    imagerySet: 'Aerial',
    culture: 'zh-Hans',
    maxZoom: 19,
  }),
}

export default class MapUtil {
  private static _instance: MapUtil

  static instance(): MapUtil {
    if (!this._instance) {
      this._instance = new MapUtil()
    }
    return this._instance
  }
  private constructor() {}

  public map: LMap | null = null
  private baseMapKey: BaseMapEnum = BaseMapEnum.VectorWithLabel
  private lastDrawLayer: L.Layer | null = null

  private removeMap() {
    if (this.map) {
      this.map.remove()
      this.map = null
      this.lastDrawLayer = null
    }
  }
  public async initMap(containerId?: string) {
    this.removeMap()
    this.map = new LMap(containerId || 'map', {
      center: [23.024, 114.506], // 地图中心
      zoom: 4, //缩放比列
      maxZoom: 19,
      minZoom: 2,
      layers: [baseMaps[this.baseMapKey]!],
      zoomControl: false, // + - 按钮
      doubleClickZoom: false, // 双击放大
      attributionControl: false, // 右下角leaflet标识
      zoomAnimation: true, // 缩放动画
      preferCanvas: true, // 使用canvas渲染
      // markerZoomAnimation: false, // 禁用标记缩放动画
    })
    this.map.pm.setLang('zh')
    // 监听绘制事件完成
    this.map.on('pm:create', (e) => {
      this.lastDrawLayer = e.layer
    })
    return this.map
  }
  /**
   * 切换底图
   */
  public changeBaseMap(type: keyof typeof baseMaps) {
    if (this.map) {
      if (type === this.baseMapKey) return
      this.map.removeLayer(baseMaps[this.baseMapKey]!)
      this.map.addLayer(baseMaps[type]!)
      this.baseMapKey = type
    }
  }
  /**
   * 经纬度转度分秒
   */
  public static decimalToDMS(
    decimal: number,
    type: 'latitude' | 'longitude'
  ): string {
    const isLatitude = type === 'latitude'
    const direction =
      decimal < 0 ? (isLatitude ? 'S' : 'W') : isLatitude ? 'N' : 'E'
    decimal = Math.abs(decimal) // 取绝对值
    const degrees = Math.floor(decimal)
    const minutesDecimal = (decimal - degrees) * 60
    const minutes = Math.floor(minutesDecimal)
    const seconds = ((minutesDecimal - minutes) * 60).toFixed(3) // 四舍五入到三位小数

    return `${degrees}°${minutes}′${seconds} ${direction}`
  }
  /**
   * 绘制
   */
  public draw(type: 'Rectangle' | 'Polygon') {
    if (this.lastDrawLayer) {
      this.map!.removeLayer(this.lastDrawLayer)
      this.lastDrawLayer = null
    }
    this.map!.pm.enableDraw(type)
  }
  /**
   * 加载kml
   */
  public addKml(file: File, callback: (success: boolean) => void) {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = () => {
      fetch(reader.result as string)
        .then((res) => res.text())
        .then((kmltext) => {
          const parser = new DOMParser()
          const kml = parser.parseFromString(kmltext, 'text/xml')
          const kmlLayer = new L.KML(kml)
          const isSinglePolygon = MapUtil.isSinglePolygon(kmlLayer.latLngs)
          if (isSinglePolygon) {
            this.lastDrawLayer && this.map!.removeLayer(this.lastDrawLayer)
            this.lastDrawLayer = kmlLayer
            this.map?.addLayer(this.lastDrawLayer)
            const bounds = kmlLayer.getBounds()
            this.map?.fitBounds(bounds)
            callback(true)
          } else {
            callback(false)
          }
        })
    }
    reader.onerror = (e) => console.log(e)
  }
  /**
   * 加载shp
   */
  public addShp(
    file: File,
    callback: (success: boolean, msg?: string) => void
  ) {
    const reader = new FileReader()
    reader.onload = (e) => {
      const shpfile = L.shapefile(e.target!.result, { isArrayBuffer: true })
      shpfile.on('data:loaded', () => {
        if (shpfile.getLayers().length > 1) {
          callback(false)
        } else if (shpfile.getLayers().length === 1) {
          this.lastDrawLayer && this.map!.removeLayer(this.lastDrawLayer)
          this.lastDrawLayer = shpfile
          this.map?.addLayer(this.lastDrawLayer!)
          const bounds = shpfile.getBounds()
          this.map?.fitBounds(bounds)
          callback(true)
        } else {
          callback(false, '未找到图形数据')
        }
      })
    }
    reader.onerror = (e) => console.log(e)
    reader.readAsArrayBuffer(file)
  }
  /**
   * 判断是否为单多边形
   */
  public static isSinglePolygon(latLngs: L.LatLng[]) {
    if (latLngs.length < 4) {
      return false
    }
    const startPoint = latLngs[0]
    const endPoint = latLngs[latLngs.length - 1]
    if (!startPoint.equals(endPoint)) {
      return false
    }
    return latLngs.every((latlng, index) => {
      if (
        latlng.equals(startPoint) &&
        index !== 0 &&
        index !== latLngs.length - 1
      ) {
        return false
      } else {
        return true
      }
    })
  }
}
