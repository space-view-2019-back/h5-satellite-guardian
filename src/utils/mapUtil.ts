import * as L from 'leaflet'
import { ShipDetails, ShipInfo } from '@/api/sat-ais-handle/types'
import clickedInnerUrl from '@/assets/images/clickedInner.png'
import clickedOuterUrl from '@/assets/images/clickedOuter.png'
import GroundEffectShip from '@/assets/images/ship/地翼.png'
import PleasureCraft from '@/assets/images/ship/娱乐用途船.png'
import PassengerShip from '@/assets/images/ship/客船.png'
import Sailboat from '@/assets/images/ship/帆船.png'
import Tugboat from '@/assets/images/ship/拖船.png'
import SearchAndRescueShip from '@/assets/images/ship/搜寻救援船.png'
import OilTanker from '@/assets/images/ship/油轮.png'
import FishingVessel from '@/assets/images/ship/渔船.png'
import SpecialPurposeShip from '@/assets/images/ship/特殊类型船.png'
import CargoShip from '@/assets/images/ship/货船.png'
import HighSpeedShip from '@/assets/images/ship/高速船.png'
import { BaseMapEnum } from '@/enums/BaseMapEnum'
import EventBus from '@/utils/eventbus'
import '@/utils/leaflet.shpfile.js'
import '@/utils/shp'
import { useShipTypes } from '@/views/dataPlatform/hooks/useShipTypes'
import '@geoman-io/leaflet-geoman-free'
import '@geoman-io/leaflet-geoman-free/dist/leaflet-geoman.css'
import { Map as LMap, TileLayer } from 'leaflet'
import 'leaflet-bing-layer'
import 'leaflet-kml'
import 'leaflet-markers-canvas'
import 'leaflet-providers/leaflet-providers'
import 'leaflet/dist/leaflet.css'
import 'leaflet-rotatedmarker'

const shipImages: Record<string, string> = {
  翼地效应船: GroundEffectShip,
  帆船: Sailboat,
  高速船: HighSpeedShip,
  货船: CargoShip,
  客船: PassengerShip,
  搜寻救援船: SearchAndRescueShip,
  特殊类型船: SpecialPurposeShip,
  拖船: Tugboat,
  油轮: OilTanker,
  娱乐用途船: PleasureCraft,
  渔船: FishingVessel,
}

const { shipTypeDesc } = useShipTypes()

interface Marker extends L.Marker {
  mmsi: string
}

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
  private static _instance: MapUtil | undefined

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
  private markersCanvasLayer: L.MarkersCanvas | null = null
  private idMMSIMaps: Map<string, string> = new Map() // id和MMSI的映射关系，判断新传入的数据是否已经存在
  private cacheMarkers: Marker[] = [] // 新传入的数据都会追加到这里，Array<Marker>
  private raderAnimationId: number | null = null // 动画id
  private raderMarkerInner: L.Marker | null = null // 雷达标记1
  private raderMarkerOuter: L.Marker | null = null // 雷达标记2
  private clickedClientX: number = 0 // 鼠标点击的x坐标
  private singleShipMarker: L.Marker | null = null // 通过SearchBar检索的单个船只

  /**
   * 销毁地图
   */
  public destroyMap() {
    if (this.map) {
      this.lastDrawLayer = null
      this.clearAisShip()
      this.removeRadar()
      this.map.remove()
      this.map = null
    }
  }
  /**
   * 销毁实例
   */
  public destroyInstance() {
    this.destroyMap()
    MapUtil._instance = undefined
  }
  /**
   * 初始化地图
   * @param containerId 容器id
   * @returns
   */
  public async initMap(containerId?: string) {
    this.destroyMap()
    if (!this.map) {
      this.map = new LMap(containerId || 'map', {
        center: [23.024, 114.506], // 地图中心
        zoom: 4, //缩放比列
        maxZoom: 18,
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
      // 监听地图点击事件
      this.map.on('click', (e) => {
        this.clickedClientX = e.originalEvent.clientX
        this.removeRadar()
      })
    }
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
  /**
   * 批量添加船舶
   */
  public addAisShip(shipList: ShipInfo[], options?: any) {
    if (!this.markersCanvasLayer) {
      this.markersCanvasLayer = new L.MarkersCanvas()
      this.markersCanvasLayer.addTo(this.map!)
    }

    const shipListMaps = new Map()
    shipList.forEach((item: ShipInfo) => {
      shipListMaps.set(item.mmsi, true)
    })
    // 删除地图中不在shipList中的marker
    const toBeDeledMarkers: Marker[] = []
    this.cacheMarkers.forEach((item) => {
      if (!shipListMaps.has(item.mmsi)) {
        toBeDeledMarkers.push(item)
        this.idMMSIMaps.delete(item.mmsi)
      }
    })
    this.markersCanvasLayer.removeMarkers(toBeDeledMarkers)

    // 添加不在地图中的marker
    const toBeAddedMarkers: Marker[] = []
    shipList.forEach((item: ShipInfo) => {
      if (this.idMMSIMaps.has(item.mmsi)) {
        // 如果已经加载，直接忽视
        return
      }
      if (item.lat && item.lng) {
        const marker = L.marker([item.lat, item.lng], {
          title: item.mmsi,
          icon: L.icon({
            iconUrl: shipImages[shipTypeDesc(Number(item.st))] || CargoShip,
            iconSize: [14, 18],
            iconAnchor: [7, 9],
            rotationAngle: item.td || 0,
          } as L.IconOptions & { rotationAngle: number }),
        }) as Marker
        marker.setOpacity(0.3)

        marker.mmsi = item.mmsi

        // marker.bindTooltip("This is a tooltip!");
        // marker.on('mouseover', function(e) {
        //   marker.openTooltip();
        // });
        // marker.on('mouseout', function(e) {
        //   marker.closeTooltip();
        // });
        marker.on('click', (e) => {
          console.log(e)
          if (!marker.mmsi) return
          setTimeout(() => {
            this.addRadar(item.lat, item.lng)

            // 判断当前点击位置在map容器的左半部分还是右半部分
            const mapContainer = document.getElementById('map')
            if (!mapContainer) return
            const mapRect = mapContainer.getBoundingClientRect()
            const offsetX = this.clickedClientX - mapRect.left
            const containerWidth = mapRect.width
            let isDialogInRight = false
            if (offsetX < containerWidth / 2) {
              isDialogInRight = true
            } else {
              isDialogInRight = false
            }
            EventBus.$emit('showShipInfo', {
              baseInfo: item,
              isDialogInRight,
            })
          }, 100)
        })
        this.idMMSIMaps.set(item.mmsi, item.mmsi)
        this.cacheMarkers.push(marker)
        toBeAddedMarkers.push(marker)
      }
    })
    this.markersCanvasLayer!.addMarkers(toBeAddedMarkers)
  }
  /**
   * 添加单个船
   */
  public addSingleShip(shipDetails: ShipDetails, options?: any) {
    // 单船检索结果只保留一个，每次添加删除之前的
    this.removeSingleShip()

    const {mmsi,st, td} = shipDetails
    const lat = 24.35
    const lng = 120.5
    if(!mmsi || !lat || !lng) return
    const marker = L.marker([lat, lng], {
      title: mmsi,
      rotationAngle: td || 90,
      icon: L.icon({
        iconUrl: shipImages[shipTypeDesc(Number(st))] || CargoShip,
        iconSize: [14, 18],
        iconAnchor: [7, 9],
      }),
    } as L.MarkerOptions & { rotationAngle: number }) as Marker
    marker.mmsi = mmsi

    const clickEvent = () => {
      // 判断当前点击位置在map容器的左半部分还是右半部分
      const mapContainer = document.getElementById('map')
      if (!mapContainer) return
      const mapRect = mapContainer.getBoundingClientRect()
      const offsetX = this.clickedClientX - mapRect.left
      const containerWidth = mapRect.width
      let isDialogInRight = false
      if (offsetX < containerWidth / 2) {
        isDialogInRight = true
      } else {
        isDialogInRight = false
      }
      EventBus.$emit('showShipInfo', {
        baseInfo: shipDetails,
        isDialogInRight,
      })
    }

    marker.on('click', (e) => {
      this.addRadar(lat, lng)
      setTimeout(() => {
        clickEvent()
      }, 100)
    })
    this.singleShipMarker = marker
    this.map?.flyTo([lat, lng], 10, {
      duration: 1.5
    })
    this.singleShipMarker.addTo(this.map!)
    this.addRadar(lat, lng)
    setTimeout(() => {
      clickEvent()
    }, 2000)
  }
  /**
   * 删除单船
   */
  public removeSingleShip () {
    if (this.singleShipMarker) {
      this.singleShipMarker.remove()
      this.singleShipMarker = null
    }
  }
  /**
   * 清除ais船
   */
  public clearAisShip() {
    this.removeRadar()

    this.markersCanvasLayer?.removeMarkers(this.cacheMarkers)
    this.markersCanvasLayer?.remove()
    this.markersCanvasLayer = null
    this.cacheMarkers = []
    this.idMMSIMaps = new Map()
  }
  /**
   * 添加雷达
   */
  public addRadar(lat: number, lng: number) {
    this.removeRadar()
    this.raderMarkerInner = L.marker([lat, lng], {
      icon: L.icon({
        iconUrl: clickedInnerUrl,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      }),
      opacity: 1,
    }).addTo(this.map!)
    this.raderMarkerOuter = L.marker([lat, lng], {
      icon: L.icon({
        iconUrl: clickedOuterUrl,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      }),
      opacity: 1,
    }).addTo(this.map!)

    let growing = true
    const maxRadius = 44 // 最大半径
    const minRadius = 28 // 最小半径
    const animateRadar = () => {
      if (!this.raderMarkerOuter!.getIcon()!.options!.iconSize) {
        return
      }
      let currentRadius = (
        this.raderMarkerOuter!.getIcon()!.options!.iconSize as number[]
      )[0]

      if (growing) {
        currentRadius += 0.4
        if (currentRadius >= maxRadius) {
          growing = false
        }
      } else {
        currentRadius = minRadius
        growing = true
      }
      this.raderMarkerOuter!.setIcon(
        L.icon({
          iconUrl: clickedInnerUrl,
          iconSize: [currentRadius, currentRadius],
          iconAnchor: [currentRadius / 2, currentRadius / 2],
        })
      )
      this.raderMarkerOuter!.setOpacity(
        1 - ((currentRadius - minRadius) / (maxRadius - minRadius)) * 0.8
      )

      this.raderAnimationId = requestAnimationFrame(animateRadar)
    }

    animateRadar()
  }
  /**
   * 删除当前雷达效果
   */
  public removeRadar() {
    if (this.raderMarkerInner) {
      this.raderMarkerInner.remove()
      this.raderMarkerInner = null
      // 300ms之后判断是否还有雷达，如果没有，则清除船舶详情dialog
      setTimeout(() => {
        if (!this.raderMarkerOuter) {
          EventBus.$emit('toggleShipInfoDialog', false)
        }
      }, 300)
    }
    if (this.raderMarkerOuter) {
      this.raderMarkerOuter.remove()
      this.raderMarkerOuter = null
    }
    if (this.raderAnimationId) {
      cancelAnimationFrame(this.raderAnimationId)
      this.raderAnimationId = null
    }
  }
}
