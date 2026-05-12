// sort-imports-ignore
import * as L from 'leaflet'
import {
  AreaShip,
  DayTotal,
  ShipDetails,
  ShipInfo,
  TrackNode,
  TransformTrackNode,
} from '@/api/sat-ais-handle/types'
import clickedInnerUrl from '@/assets/images/clickedInner.png'
import dianUrl from '@/assets/images/点.svg'
import clickedOuterUrl from '@/assets/images/clickedOuter.png'
import truckIconUrl from '@/assets/images/truck.png'
import GroundEffectShip from '@/assets/images/ship/地翼.svg'
import PleasureCraft from '@/assets/images/ship/娱乐用途船.svg'
import PassengerShip from '@/assets/images/ship/客船.svg'
import Sailboat from '@/assets/images/ship/帆船.svg'
import Tugboat from '@/assets/images/ship/拖船.svg'
import SearchAndRescueShip from '@/assets/images/ship/搜寻救援船.svg'
import OilTanker from '@/assets/images/ship/油轮.svg'
import FishingVessel from '@/assets/images/ship/渔船.svg'
import SpecialPurposeShip from '@/assets/images/ship/特殊类型船.svg'
import CargoShip from '@/assets/images/ship/货船.svg'
import HighSpeedShip from '@/assets/images/ship/高速船.svg'
import { BaseMapEnum } from '@/enums/BaseMapEnum'
import EventBus from '@/utils/eventbus'
import '@/utils/leaflet.shpfile.js'
import '@/utils/shp'
import { useShipTypes } from '@/views/dataPlatform/hooks/useShipTypes'
import '@geoman-io/leaflet-geoman-free'
import '@geoman-io/leaflet-geoman-free/dist/leaflet-geoman.css'
import { bearing } from '@turf/turf'
import { Map as LMap, TileLayer } from 'leaflet'
import 'leaflet-bing-layer'
import 'leaflet-kml'
import 'leaflet-markers-canvas'
import 'leaflet-providers/leaflet-providers'
import 'leaflet-rotatedmarker'
import 'leaflet/dist/leaflet.css'
import '@/utils/Leaflet.markerplayer'
import '@/utils/L.LabelTextCollision'

import { useAisStore } from '@/store'
import { GetVehicleSensorDataItem } from '@/api/sat-information/vehicleSensorDataController'

const aisStore = useAisStore()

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

const htmlTemplate = (trackNode: TrackNode, shipInfo: ShipDetails) => {
  return `
    <div class="custom-mark-table">
      <div>船名：${shipInfo.shipName || '-'}</div>
      <div>MMSI：${shipInfo.mmsi || '-'}</div>
      <div>速度：${trackNode.ss || '-'} 节</div>
      <div>航迹向：${trackNode.rotationAngle?.toFixed(3) || '-'} 度</div>
      <div>时间：${trackNode.timestamp || '-'}</div>
      <div>距离起点距离：${trackNode.distanceFromStartingPoint}</div>
    </div>
    `
}
const { shipTypeDesc, getShipTypeColor } = useShipTypes()

interface Marker extends L.Marker {
  mmsi: string
}

// 天地图 API Key
const tiandituKey = '878df5070fbb19b65879f9ccd7ccc292'

const baseMaps: Record<string, TileLayer[]> = {
  // Vector: null,
  VectorWithLabel: [
    L.tileLayer(
      `https://t4.tianditu.gov.cn/DataServer?T=vec_w&x={x}&y={y}&l={z}&tk=d5bfee021b7bd548a4c24cd3fe22031c`,
      {
        attribution:
          '&copy; <a href="https://www.tianditu.gov.cn/">天地图</a> contributors',
      } as L.TileLayerOptions
    ),
    L.tileLayer(
      `https://t4.tianditu.gov.cn/DataServer?T=cva_w&x={x}&y={y}&l={z}&tk=d5bfee021b7bd548a4c24cd3fe22031c`,
      {
        attribution:
          '&copy; <a href="https://www.tianditu.gov.cn/">天地图</a> contributors',
      } as L.TileLayerOptions
    ),
  ],
  openstreetmap: [
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      minZoom: 0,
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    } as L.TileLayerOptions),
  ],
  SatelliteWithLabel: [
    L.tileLayer(
      `https://t4.tianditu.gov.cn/DataServer?T=img_w&x={x}&y={y}&l={z}&tk=d5bfee021b7bd548a4c24cd3fe22031c`,
      {
        attribution:
          '&copy; <a href="https://www.tianditu.gov.cn/">天地图</a> contributors',
      } as L.TileLayerOptions
    ),
    L.tileLayer(
      `https://t4.tianditu.gov.cn/DataServer?T=cia_w&x={x}&y={y}&l={z}&tk=d5bfee021b7bd548a4c24cd3fe22031c`,
      {
        attribution:
          '&copy; <a href="https://www.tianditu.gov.cn/">天地图</a> contributors',
      } as L.TileLayerOptions
    ),
  ],
  Satellite: [
    L.tileLayer(
      `https://t4.tianditu.gov.cn/DataServer?T=img_w&x={x}&y={y}&l={z}&tk=d5bfee021b7bd548a4c24cd3fe22031c`,
      {
        attribution:
          '&copy; <a href="https://www.tianditu.gov.cn/">天地图</a> contributors',
      } as L.TileLayerOptions
    ),
  ],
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
  private baseMapKey: BaseMapEnum = BaseMapEnum.SatelliteWithLabel
  public lastDrawLayer: L.Layer | null = null
  private markersCanvasLayer: L.MarkersCanvas | null = null
  private idMMSIMaps: Map<string, string> = new Map() // id和MMSI的映射关系，判断新传入的数据是否已经存在
  private cacheMarkers: Marker[] = [] // 新传入的数据都会追加到这里，Array<Marker>
  private raderAnimationId: number | null = null // 动画id
  private raderMarkerInner: L.Marker | null = null // 雷达标记1
  private raderMarkerOuter: L.Marker | null = null // 雷达标记2
  private clickedClientX: number = 0 // 鼠标点击的x坐标
  private singleShipMarker: L.Marker | null = null // 通过SearchBar检索的单个船只
  private vehicleMarker: L.Marker | null = null // 车辆标记
  public trackLayers: L.Layer[] = [] // 船只轨迹
  private movingMarker: L.Marker | null | any = null // 移动的标记
  private movingMarkerText: L.Marker | null | any = null // 移动的标记文本
  private durations: number[] = [] // 移动时长
  private trackNodesArr: TrackNode[] = [] // 船只轨迹节点
  // @ts-ignore
  private labelTextCollision = new L.LabelTextCollision({
    collisionFlg: true,
  })

  /**
   * 销毁地图
   */
  public destroyMap() {
    if (this.map) {
      this.removeLastDrawLayer()
      this.clearAisShip()
      this.removeRadar()
      this.removeMovingMarker()
      this.removeTrack()
      this.removeVehicleMarker()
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
   * @param isCollision 是否开启碰撞检测
   * @returns
   */
  public async initMap(containerId?: string, isCollision = false) {
    this.destroyMap()
    if (!this.map) {
      this.map = new LMap(containerId || 'map', {
        center: [23.024, 100.506], // 地图中心
        zoom: 4, //缩放比列
        maxZoom: 18,
        minZoom: 4,
        layers: baseMaps[this.baseMapKey]!,
        zoomControl: false, // + - 按钮
        doubleClickZoom: false, // 双击放大
        attributionControl: true, // 右下角leaflet标识
        zoomAnimation: true, // 缩放动画
        preferCanvas: true, // 使用canvas渲染
        markerZoomAnimation: false, // 禁用标记缩放动画
        renderer: isCollision ? this.labelTextCollision : undefined,
      })
      // 添加比例尺
      L.control.scale({ position: 'bottomleft' }).addTo(this.map)
      this.map.pm.setLang('zh')
      this.map.pm.setPathOptions({
        fillOpacity: 0, // 填充透明度
      })
      // 监听绘制事件完成
      this.map.on('pm:create', (e) => {
        this.lastDrawLayer = e.layer
        if (this.lastDrawLayer) {
          EventBus.$emit('pmCreated', this.lastDrawLayer)
        }
      })

      // 监听地图点击事件
      this.map.on('click', (e) => {
        this.clickedClientX = e.originalEvent.clientX
        this.removeRadar()
      })

      // 组件中监听
      EventBus.$emit('monitorMap')
    }
    return this.map
  }

  /**
   * 删除最后一次绘制的图层
   */
  public removeLastDrawLayer() {
    if (this.lastDrawLayer) {
      this.map!.removeLayer(this.lastDrawLayer)
      this.lastDrawLayer = null
    }
  }

  /**
   * 切换底图
   */
  public changeBaseMap(type: BaseMapEnum) {
    if (this.map) {
      if (type === this.baseMapKey) return
      baseMaps[this.baseMapKey]!.forEach((layer) => {
        this.map!.removeLayer(layer)
      })
      baseMaps[type]!.forEach((layer) => {
        this.map!.addLayer(layer)
      })
      this.baseMapKey = type as BaseMapEnum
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
    this.removeLastDrawLayer()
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
            this.removeLastDrawLayer()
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
   * 绘制多边形
   */
  public drawPolygonByJson(coordinates: [number, number][]) {
    setTimeout(() => {
      const latlngs = coordinates.map((item) => [
        item[1],
        item[0],
      ]) as L.LatLngExpression[]
      console.log(latlngs)
      const layer = L.polygon(latlngs, { color: '#3388ff', fill: false })
      layer.addTo(this.map!)
      this.lastDrawLayer = layer
    }, 1000)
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
          this.removeLastDrawLayer()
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
   * 批量添加每日统计的船
   */
  public addDailyShip(list: DayTotal[]) {
    this.clearAisShip()
    this.addAisShip(list, [-180, -90, 180, 90], aisStore.lastShipFilter)
  }
  /**
   * 批量添加船舶
   */
  public addAisShip(
    shipList: Array<ShipInfo> | Array<DayTotal>,
    bbox: number[],
    currentShipFilter: AreaShip
  ) {
    if (!this.map) return
    if (!this.markersCanvasLayer) {
      this.markersCanvasLayer = new L.MarkersCanvas()
      this.markersCanvasLayer.addTo(this.map!)
    }

    const shipListMaps = new Map()
    shipList.forEach((item) => {
      shipListMaps.set(item.mmsi, true)
    })

    // toBeDeledMarkers为即将删除的点
    const toBeDeledMarkers: Marker[] = []
    let isChangeFilter = false
    if (
      JSON.stringify(currentShipFilter) ===
      JSON.stringify(aisStore.lastShipFilter)
    ) {
      isChangeFilter = false
    } else {
      isChangeFilter = true
      aisStore.setLastShipFilter(currentShipFilter)
    }
    this.cacheMarkers.forEach((item) => {
      if (isChangeFilter) {
        // 删除之前的数据
        if (!shipListMaps.has(item.mmsi)) {
          toBeDeledMarkers.push(item)
          this.idMMSIMaps.delete(item.mmsi)
        }
      } else {
        // 删除不在bbox范围内的点
        if (!this.isMarkerInBBox(item, bbox)) {
          toBeDeledMarkers.push(item)
          this.idMMSIMaps.delete(item.mmsi)
        }
      }
    })
    this.markersCanvasLayer.removeMarkers(toBeDeledMarkers)

    // 添加不在地图中的marker
    const toBeAddedMarkers: Marker[] = []
    shipList.forEach((item) => {
      if (this.idMMSIMaps.has(item.mmsi)) {
        // 如果已经加载，直接忽视
        return
      }
      if (item.lat && item.lng) {
        const marker = L.marker([item.lat, item.lng], {
          title: item.mmsi,
          icon: L.icon({
            iconUrl: item?.st
              ? shipImages[shipTypeDesc(Number(item.st))]
              : CargoShip,
            iconSize: [12, 16],
            iconAnchor: [6, 8],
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

    const { mmsi, st, td } = shipDetails
    const lat = 24.35
    const lng = 120.5
    if (!mmsi || !lat || !lng) return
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

    marker.on('click', () => {
      this.addRadar(lat, lng)
      setTimeout(() => {
        clickEvent()
      }, 100)
    })
    this.singleShipMarker = marker
    this.map?.flyTo([lat, lng], 10, {
      duration: 1.5,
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
  public removeSingleShip() {
    if (this.singleShipMarker) {
      this.singleShipMarker.remove()
      this.singleShipMarker = null
    }
  }
  /**
   * 格式化经纬度显示文本
   */
  private formatCoordinatesTooltip(lat: number, lng: number): string {
    // const latDMS = MapUtil.decimalToDMS(lat, 'latitude')
    // const lngDMS = MapUtil.decimalToDMS(lng, 'longitude')
    return `
      <div style="padding: 4px 8px; font-size: 12px; line-height: 1.5;">
        <div><strong>车辆位置</strong></div>
        <div>经度: ${lng}°</div>
        <div>纬度: ${lat}°</div>
        <div>时间: ${new Date().toLocaleString()}</div>
      </div>
    `
  }

  /**
   * 添加或更新车辆标记
   */
  public addOrUpdateVehicleMarker(
    lat: number,
    lng: number,
    vehicleId?: string
  ) {
    if (!this.map) return

    if (this.vehicleMarker) {
      // 如果标记已存在，更新位置和 tooltip
      this.vehicleMarker.setLatLng([lat, lng])
      // 更新 tooltip 内容
      const tooltip = this.vehicleMarker.getTooltip()
      if (tooltip) {
        tooltip.setContent(this.formatCoordinatesTooltip(lat, lng))
      } else {
        // 如果 tooltip 不存在，重新绑定
        this.vehicleMarker.bindTooltip(
          this.formatCoordinatesTooltip(lat, lng),
          {
            permanent: false,
            direction: 'top',
            offset: [0, -12],
            className: 'vehicle-marker-tooltip',
          }
        )
      }
    } else {
      // 如果标记不存在，创建新标记
      this.vehicleMarker = L.marker([lat, lng], {
        title: '',
        icon: L.icon({
          iconUrl: truckIconUrl,
          iconSize: [48, 24],
          iconAnchor: [24, 12],
        }),
        zIndexOffset: 1000, // 确保车辆标记在船舶标记之上
      })

      // 绑定 tooltip，显示经纬度信息
      this.vehicleMarker.bindTooltip(this.formatCoordinatesTooltip(lat, lng), {
        permanent: false, // 不永久显示
        direction: 'top', // tooltip 显示在标记上方
        offset: [0, -12], // 偏移量
        className: 'vehicle-marker-tooltip', // 自定义样式类
      })

      // 监听鼠标悬停事件，确保 tooltip 正确显示
      this.vehicleMarker.on('mouseover', () => {
        this.vehicleMarker?.openTooltip()
      })

      this.vehicleMarker.on('mouseout', () => {
        this.vehicleMarker?.closeTooltip()
      })

      this.vehicleMarker.addTo(this.map)
    }
  }
  /**
   * 删除车辆标记
   */
  public removeVehicleMarker() {
    if (this.vehicleMarker) {
      this.vehicleMarker.remove()
      this.vehicleMarker = null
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
  /**
   * 绘制轨迹
   */
  public drawTrack(
    nodeList: TransformTrackNode[],
    trackNodesArr: TrackNode[],
    shipInfo: ShipDetails
  ) {
    this.removeTrack()
    this.trackNodesArr = trackNodesArr
    // 存储碰撞检测的时间点
    const layerGroup = L.featureGroup().addTo(this.map!)
    this.trackLayers.push(layerGroup)

    nodeList.forEach((e, pIndex) => {
      const latlngs: L.LatLngExpression[] = e.list.map((item) => [
        item.lat,
        item.lon,
      ])
      e.list.forEach((v, i) => {
        if (pIndex > 0 && i === 0) {
          // 与上一条线的终点重复，不重复绘制
          return
        }
        if (!v.lat || !v.lon) {
          return
        }

        // 1.轨迹点（方向箭头图标点）
        const rotationAngle = i < e.list.length - 1 ? v.rotationAngle : v.td
        const marker = L.marker([v.lat, v.lon], {
          icon: L.icon({
            iconUrl: shipImages[shipTypeDesc(shipInfo.shipType)] || CargoShip,
            iconSize: [14, 14],
            iconAnchor: [7, 7],
          }),
          rotationAngle: rotationAngle,
        } as L.MarkerOptions & { rotationAngle: number }) as Marker
        // marker.bindTooltip(v.timestamp).isPopupOpen()
        const html = htmlTemplate(v, shipInfo)
        marker.bindTooltip(html, {
          className: 'custom-mark',
        })
        marker.addTo(this.map!)
        this.trackLayers.push(marker)

        // 2.碰撞检测的时间点
        const latlng = L.latLng(v.lat, v.lon)
        const markerText = L.circleMarker(latlng, {
          radius: 0,
          opacity: 0,
          text: v.timestamp.toString(),
          textStyle: {
            stroke: true,
            strokeColor: '#000',
            color: '#fff',
            font: '12px Arial',
            offsetX: 10,
            offsetY: 10,
          },
        } as L.CircleMarkerOptions & { text: string; textStyle: any })
        layerGroup.addLayer(markerText)
      })
      // 3.轨迹线
      const polyline = L.polyline(latlngs, {
        color: getShipTypeColor(shipInfo.shipType),
        dashArray: e.isDash ? '10, 10' : undefined,
      }).addTo(this.map!)
      this.trackLayers.push(polyline)
    })
    // 计算所有 trackLayers 的地理边界
    const bounds = L.latLngBounds([])

    this.trackLayers.forEach((layer) => {
      if (layer instanceof L.Marker) {
        bounds.extend(layer.getLatLng())
      } else if (layer instanceof L.Polyline) {
        bounds.extend(layer.getBounds())
      }
    })

    // 缩放地图以适应所有轨迹和标记
    this.map!.fitBounds(bounds, {
      padding: [80, 80],
      duration: 1.5,
    })

    /**
     * 添加移动的标记
     */
    this.removeMovingMarker()
    const latlngs = trackNodesArr.map((e) => {
      return {
        latlng: [e.lat, e.lon],
      }
    })
    const lastNode = trackNodesArr[trackNodesArr.length - 1]
    const totalTime = lastNode.diffInSecondsFromStart!
    const expectTotalTime = 120 * 1000 // 预期2分钟走完
    const k = expectTotalTime / totalTime
    this.durations = trackNodesArr
      .map((e) => e.timeToNextPoint! * k)
      .slice(0, -1)
    const initAngle = trackNodesArr[0].rotationAngle
    this.movingMarker = L.markerPlayer(latlngs, this.durations, {
      icon: L.icon({
        iconUrl: FishingVessel,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      }),
      rotationAngle: initAngle,
      zIndexOffset: 1000,
    }).addTo(this.map)
    if (shipInfo.shipName) {
      this.movingMarkerText = L.markerPlayer(latlngs, this.durations, {
        icon: L.divIcon({
          html: `<div>${shipInfo.shipName}</div>`,
          className: 'my-div-icon', // 自定义样式类
          iconSize: [180, 40], // 图标的尺寸
          iconAnchor: [20, 40], // 图标的锚点
        }),
        zIndexOffset: 1000,
      }).addTo(this.map)
    }

    this.movingMarker!.on('segmentend', ({ index }: { index: number }) => {
      if (index < trackNodesArr.length - 1) {
        const rotationAngle = trackNodesArr[index + 1].rotationAngle
        this.movingMarker.setRotationAngle(rotationAngle)
      } else {
        const td =
          trackNodesArr[index].td || trackNodesArr[index - 1].rotationAngle
        this.movingMarker.setRotationAngle(td)
      }
    })
    this.movingMarker!.on(
      'progresschange',
      ({
        progress,
        currentIndex,
      }: {
        progress: number
        currentIndex: number
      }) => {
        aisStore.setTimeProgress(progress)
        aisStore.setCurrentIndex(currentIndex)
      }
    )
    this.movingMarker!.on('end', () => {
      EventBus.$emit('handleIsPaly', false)
    })
    this.movingMarker!.on('start', () => {
      this.movingMarker.setRotationAngle(initAngle)
    })
  }

  /**
   * 绘制车辆轨迹
   */
  public drawVehicleTrack(
    trackNodesArr: {
      lat: number
      lon: number
      time: string
      rotationAngle: number
    }[]
  ) {
    trackNodesArr.forEach((v) => {
      // 1.轨迹点（方向箭头图标点）
      const marker = L.marker([v.lat, v.lon], {
        icon: L.icon({
          iconUrl: CargoShip,
          iconSize: [14, 14],
          iconAnchor: [7, 7],
        }),
        rotationAngle: v.rotationAngle,
        zIndexOffset: 100, // 设置较低的层级，确保显示在车辆标记下方
      } as L.MarkerOptions & { rotationAngle: number }) as Marker
      const html = `
      <div class="custom-mark-table">
        <div>经度：${v.lon}°</div>
        <div>纬度：${v.lat}°</div>
        <div>时间：${v.time}</div>
      </div>
    `
      marker.bindTooltip(html, {
        className: 'custom-mark',
      })
      marker.addTo(this.map!)
      this.trackLayers.push(marker)
    })
    // 2.轨迹线
    const latlngs: L.LatLngExpression[] = trackNodesArr.map((e) => [
      e.lat,
      e.lon,
    ])
    const polyline = L.polyline(latlngs, {
      color: '#90ee90',
    }).addTo(this.map!)
    this.trackLayers.push(polyline)
  }

  /**
   * 绘制车辆点位
   */
  public drawVehicleTrack2(nodeList: GetVehicleSensorDataItem[]) {
    if (!this.markersCanvasLayer) {
      this.markersCanvasLayer = new L.MarkersCanvas()
      this.markersCanvasLayer.addTo(this.map!)
    }
    this.markersCanvasLayer.removeMarkers(this.cacheMarkers)
    this.cacheMarkers = []

    // 普通小圆点图标（复用点击内圈的小圆点图片，缩小尺寸）
    const icon = L.icon({
      iconUrl: dianUrl,
      iconSize: [12, 12],
      iconAnchor: [6, 6],
    })

    // const markers: L.Marker[] = []

    nodeList.forEach((v) => {
      const marker = L.marker([v.lat, v.lon], {
        icon,
        zIndexOffset: 999, // 设置较高的层级，确保显示在轨迹点上方
      })
      const html = `
      <div class="custom-mark-table">
        <div>经度：${v.lon}°</div>
        <div>纬度：${v.lat}°</div>
        <div>时间：${v.time}</div>
      </div>
      `
      marker.bindTooltip(html, {
        className: 'custom-mark',
      })
      this.cacheMarkers.push(marker as Marker)
    })

    this.markersCanvasLayer!.addMarkers(this.cacheMarkers)
  }

  public removeVehicleTrack2() {
    this.markersCanvasLayer?.removeMarkers(this.cacheMarkers)
    this.cacheMarkers = []
    this.markersCanvasLayer?.remove()
    this.markersCanvasLayer = null
  }

  /**
   * 控制轨迹播放、暂停、速度
   */
  public controlTrack(callback: Function) {
    this.movingMarker && callback(this.movingMarker)
    this.movingMarkerText && callback(this.movingMarkerText)
  }
  public changeProgress(value: number) {
    this.movingMarkerText?.setProgress(value)
    if (this.movingMarker) {
      this.movingMarker.setProgress(value)
      const index = this.movingMarker._currentIndexInSetProgress
      const angle = this.trackNodesArr[index].rotationAngle
      this.movingMarker.setRotationAngle(angle)
      return this.movingMarker.getProgress()
    }
  }
  public updateDurations(speed: number) {
    if (!this.movingMarker) {
      return // 没有移动标记时，无需更新
    }

    this.movingMarker.setSpeed(speed)
    this.movingMarkerText?.setSpeed(speed)
  }

  /**
   * 删除轨迹
   */
  public removeTrack() {
    this.trackLayers.forEach((layer) => {
      layer.remove()
    })
    this.trackLayers = []
    this.durations = []
    this.trackNodesArr = []
  }

  /**
   * 删除移动的船
   */
  public removeMovingMarker() {
    if (this.movingMarker) {
      this.movingMarker.remove()
      this.movingMarkerText?.remove()
      this.movingMarker = null
      this.movingMarkerText = null
    }
  }

  /**
   * 地图分块
   * bbox 西南东北位置
   */
  public static divideBBox(bbox: number[]): number[][] {
    const rows: number = 2
    const cols: number = 4

    const [west, south, east, north] = bbox

    const latStep = (north - south) / rows // 每个子区域的纬度跨度
    const lngStep = (east - west) / cols // 每个子区域的经度跨度

    const subBBoxes: number[][] = []

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const subWest = west + col * lngStep
        const subEast = subWest + lngStep
        const subSouth = south + row * latStep
        const subNorth = subSouth + latStep

        subBBoxes.push([subWest, subSouth, subEast, subNorth])
      }
    }

    return subBBoxes
  }

  // 检查 Marker 是否在 bbox 内
  public isMarkerInBBox(marker: L.Marker, bbox: number[]): boolean {
    const { lat, lng } = marker.getLatLng()
    const [west, south, east, north] = bbox

    // 判断纬度和经度是否在 bbox 的范围内
    return lng >= west && lng <= east && lat >= south && lat <= north
  }

  /**
   * 计算坐标点之间距离
   */
  public static getDistance(from: L.LatLng, to: L.LatLng) {
    return from.distanceTo(to)
  }

  /**
   * 计算坐标点之间角度
   */
  public static getBearing(from: L.LatLng, to: L.LatLng) {
    return bearing([from.lng, from.lat], [to.lng, to.lat])
  }
}
