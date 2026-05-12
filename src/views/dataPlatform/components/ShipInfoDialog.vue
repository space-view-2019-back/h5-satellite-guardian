<template>
  <div>
    <ConfirmDialog class="loading-dialog" />

    <Dialog
      v-model:visible="visible"
      :modal="false"
      :closable="false"
      :pt="dialogPtOptions"
      :style="dialogStyle"
    >
      <template #header>
        <div class="flex w-full flex-col">
          <div class="flex h-8 items-center">
            <div
              class="ml-4 flex h-7 w-7 items-center justify-center rounded-lg bg-[#2A2A2A]"
            >
              <svg-icon size="28px" :icon-class="getIconClass" />
            </div>
            <div class="ml-4 flex-1">
              <div class="text-sm">{{ shipInfo.shipName }}</div>
              <div class="text-[#727272]">
                {{ idShipLabelMap[shipInfo.shipType] }}（船舶类型）
              </div>
            </div>
            <Button
              size="small"
              severity="secondary"
              icon="pi pi-times"
              text
              rounded
              @click="closeDialog"
            />
          </div>
          <div class="mt-2 flex w-full items-start">
            <div class="h-0.5 w-12 bg-[#C7C5C5]"></div>
            <div class="h-px w-auto flex-1 bg-[#5d5d5d]"></div>
            <div class="ml-0.5 h-px w-3 bg-[#60F1EC]"></div>
          </div>
        </div>
      </template>
      <template #default>
        <div class="flex flex-col gap-3">
          <div class="rounded-xl bg-[#262626] px-4 py-3">
            <div class="mb-4 flex h-8 items-center justify-between">
              <span class="w-20">当前状态</span>
              <Button
                label="轨迹查询"
                @click="searchTrack"
                class="round-button"
                unstyled
              />
            </div>
            <div class="mb-3 flex">
              <div class="w-1/2">
                <p class="inline-block scale-90 text-[#727272]">起点</p>
                <p class="ml-px text-[#C7C5C5]">-</p>
              </div>
              <div class="w-1/2">
                <p class="ml-px inline-block scale-90 text-[#727272]">目的地</p>
                <p class="ml-1 text-[#C7C5C5]">{{ shipInfo.destination }}</p>
              </div>
            </div>
            <div class="mb-3 flex h-7">
              <div class="w-1/2">
                <p class="inline-block scale-90 text-[#727272]">出发时间</p>
                <p class="ml-px text-[#C7C5C5]">
                  {{ shipInfo.createTime }}
                </p>
              </div>
              <div class="w-1/2">
                <p class="ml-px inline-block scale-90 text-[#727272]">
                  预到时间
                </p>
                <p class="ml-1 text-[#C7C5C5]">
                  {{ shipInfo.eta }}
                </p>
              </div>
            </div>
            <div class="flex h-7 items-center">
              <FerryProgress :progress="progress" />
            </div>
            <div class="flex h-14 items-center">
              <div class="flex w-1/3 flex-col items-start">
                <p class="inline-block scale-90 text-[#727272]">呼号</p>
                <p class="ml-px text-[#C7C5C5]">
                  {{ shipInfo.callSign }}
                </p>
              </div>
              <div class="rounded-px h-5 w-px bg-[#565656]"></div>
              <div class="flex w-1/3 flex-col items-center">
                <p class="inline-block scale-90 text-[#727272]">MMSI</p>
                <p class="ml-px text-[#C7C5C5]">
                  {{ shipInfo.mmsi }}
                </p>
              </div>
              <div class="rounded-px h-5 w-px bg-[#565656]"></div>
              <div class="flex w-1/3 flex-col items-end">
                <p class="inline-block scale-90 text-[#727272]">IMO</p>
                <p class="ml-px text-[#C7C5C5]">{{ shipInfo.imo }}</p>
              </div>
            </div>
          </div>
          <div class="rounded-xl bg-[#262626] px-4 py-3">
            <div class="flex h-8 items-center">
              <div class="flex w-1/3 flex-col items-start">
                <p class="inline-block scale-90 text-[#727272]">状态</p>
                <p class="ml-px text-[#C7C5C5]">暂无</p>
              </div>
              <div class="rounded-px h-5 w-px bg-[#565656]"></div>
              <div class="flex w-1/3 flex-col items-center">
                <p class="inline-block scale-90 text-[#727272]">长宽</p>
                <p class="ml-px text-[#C7C5C5]">
                  {{ shipInfo.length }}m，{{ shipInfo.width }}m
                </p>
              </div>
              <div class="rounded-px h-5 w-px bg-[#565656]"></div>
              <div class="flex w-1/3 flex-col items-end">
                <p class="inline-block scale-90 text-[#727272]">吃水</p>
                <p class="ml-px text-[#C7C5C5]">{{ shipInfo.draught }}m</p>
              </div>
            </div>
          </div>
          <div class="rounded-xl bg-[#262626] px-4 py-3">
            <div class="flex h-8 items-center">
              <div class="flex w-1/3 flex-col items-start">
                <p class="inline-block scale-90 text-[#727272]">船首向</p>
                <p class="ml-px text-[#C7C5C5]">{{ shipInfo.st }}</p>
              </div>
              <div class="rounded-px h-5 w-px bg-[#565656]"></div>
              <div class="flex w-1/3 flex-col items-center">
                <p class="inline-block scale-90 text-[#727272]">航迹向</p>
                <p class="ml-px text-[#C7C5C5]">
                  {{ shipInfo.td }}
                </p>
              </div>
              <div class="rounded-px h-5 w-px bg-[#565656]"></div>
              <div class="flex w-1/3 flex-col items-end">
                <p class="inline-block scale-90 text-[#727272]">航速</p>
                <p class="ml-px text-[#C7C5C5]">暂无</p>
              </div>
            </div>
          </div>
          <div class="scale-90">
            <span class="text-[#727272]">更新时间：</span>
            <span class="text-[#C7C5C5]">
              {{ shipInfo.timestamp }}
            </span>
          </div>
        </div>
      </template>
    </Dialog>
  </div>
</template>

<script lang="ts" setup>
import AisAPI from '@/api/sat-ais-handle/AisAPI'
import {
  ShipDetails,
  ShipInfo,
  TrackNode,
  TransformTrackNode,
} from '@/api/sat-ais-handle/types'
import FerryProgress from '@/components/FerryProgress/index.vue'
import SvgIcon from '@/components/SvgIcon/index.vue'
import { useAisStore } from '@/store'
import EventBus from '@/utils/eventbus'
import MapUtil from '@/utils/mapUtil'
import ToastUtil from '@/utils/toastUtil'
import dayjs from 'dayjs'
import { LatLng } from 'leaflet'
import { useConfirm } from 'primevue/useconfirm'

import { trackList } from '../hooks/mockData'
import { useShipTypes } from '../hooks/useShipTypes'

let mockDataIndex = 0

const { idShipLabelMap, shipTypeDesc } = useShipTypes()
const aisStore = useAisStore()
const confirm = useConfirm()

const getIconClass = computed(() => {
  const { shipType } = shipInfo.value
  return shipTypeDesc(shipType)
})

const dialogPtOptions = {
  mask: {
    class: 'ship-info-dialog-mask', // 给 p-dialog-mask 添加自定义类
  },
}
const isRight = ref(false)
const dialogStyle = computed(() => ({
  right: isRight.value ? '-210px' : '210px',
  width: '323px',
  border: 'none',
}))

const visible = ref(false)

const closeDialog = () => {
  visible.value = false
  EventBus.$emit('closeAll')
}
const progress = computed(() => {
  const { createTime, eta } = shipInfo.value
  if (!eta || !createTime) {
    return 0
  }
  const start = new Date(createTime)
  const now = new Date()
  const end = new Date(eta)
  return (now.getTime() - start.getTime()) / (end.getTime() - start.getTime())
})

const shipInfoMeta = {
  id: '',
  mmsi: '-',
  imo: '-',
  shipName: '',
  callSign: '-',
  shipType: 0,
  length: '-',
  width: '-',
  draught: '-',
  eta: '-',
  destination: '-',
  createTime: '-',
  timestamp: '-',
  lat: 0,
  lng: 0,
  td: 0,
  st: '-',
  sn: '-',
}
const shipInfo = ref<ShipDetails>({
  ...shipInfoMeta,
})

const getShipinfoLoading = ref(false)
const getShipinfo = async (baseInfo: ShipInfo) => {
  getShipinfoLoading.value = true
  shipInfo.value = { ...shipInfoMeta, ...baseInfo }
  try {
    const { status, info } = await AisAPI.shipInfo(baseInfo.mmsi)
    if (status) {
      shipInfo.value = { ...shipInfo.value, ...info }
    }
  } finally {
    getShipinfoLoading.value = false
  }
}

/**
 * 轨迹查询
 */
const searchTrack = async () => {
  const { mmsi } = shipInfo.value
  if (!mmsi) {
    return
  }
  const startDate = dayjs().subtract(7, 'day').format('YYYY-MM-DD HH:mm:ss')
  const endDate = dayjs().format('YYYY-MM-DD HH:mm:ss')

  // loading
  confirm.require({
    message: '数据加载中...',
    header: '',
    icon: 'pi pi-spin pi-spinner-dotted',
  })

  const { status, info } = await AisAPI.searchTrack(mmsi, startDate, endDate)
  // mockDataIndex = mockDataIndex >= trackList.length - 1 ? 0 : mockDataIndex
  // const status = true
  // const info = trackList[mockDataIndex]
  // mockDataIndex++

  if (status) {
    if (info.length < 2) {
      ToastUtil.info('轨迹线段过短，无法绘制轨迹')
      confirm.close()
      return
    }
    // 现保存当前视角，便于删除轨迹之后，恢复视角
    const { lat, lng } = MapUtil.instance().map!.getCenter()
    const zoom = MapUtil.instance().map!.getZoom()
    aisStore.setCenter(new LatLng(lat, lng))
    aisStore.setZoom(zoom)

    const { groupedData, trackNodesArr } = handleTrackNodes(info)
    visible.value = false
    EventBus.$emit('closeAll')
    EventBus.$emit('showTrackBar', true)
    MapUtil.instance().initMap('map', true)
    try {
      MapUtil.instance().drawTrack(groupedData, trackNodesArr, shipInfo.value)
      confirm.close()
    } catch (error) {
      MapUtil.instance().initMap('map', false)
      confirm.close()
    }
  }
}

/**
 * 转换数据
 */
const handleTrackNodes = (data: TrackNode[]) => {
  if (data.length === 0)
    return {
      groupedData: [],
      trackNodesArr: [],
    } // 如果数据为空，直接返回
  const trackNodesArr: TrackNode[] = []
  const startTimestamp = dayjs(data[0].timestamp)
  const startLatLng = L.latLng(data[0].lat, data[0].lon)

  const calculateNauticalMile = (distanceMeter: number) =>
    ((distanceMeter / 1000) * 0.53996 || 0).toFixed(2) + '海里'

  for (let i = 0; i < data.length; i++) {
    const e = data[i]
    if (!e.lat || !e.lon) continue
    const currentLatLng = L.latLng(e.lat, e.lon)
    e.diffInSecondsFromStart = dayjs(e.timestamp).diff(startTimestamp, 'second')
    const distanceFromStart = MapUtil.getDistance(startLatLng, currentLatLng)
    e.distanceFromStartingPoint = calculateNauticalMile(distanceFromStart)

    if (i < data.length - 1) {
      const next = data[i + 1]
      const nextLatLng = L.latLng(next.lat, next.lon)
      const diffInSeconds = dayjs(next.timestamp).diff(
        dayjs(e.timestamp),
        'second'
      )
      e.timeToNextPoint = diffInSeconds
      e.isDashToNextPoint = diffInSeconds > 24 * 60 * 60

      e.rotationAngle = MapUtil.getBearing(currentLatLng, nextLatLng)
      e.distanceToNextPoint = MapUtil.getDistance(
        L.latLng(e.lat, e.lon),
        L.latLng(data[i + 1].lat, data[i + 1].lon)
      )
      if (e.distanceToNextPoint === 0) {
        e.lat += 0.00001 * Math.random()
        e.lon += 0.00001 * Math.random()
        e.distanceToNextPoint = MapUtil.getDistance(
          L.latLng(e.lat, e.lon),
          L.latLng(data[i + 1].lat, data[i + 1].lon)
        )
      }

      // 计算速度，单位m/s
      if (diffInSeconds > 0) {
        e.speedToNextPoint = e.distanceToNextPoint / diffInSeconds
      } else {
        e.speedToNextPoint = 1 // 防止除以零
      }
    }

    trackNodesArr.push(e)
  }
  useAisStore().setTrackNodesArr(trackNodesArr)

  // 按照isDash分组
  const groupedData = groupByIsDash(trackNodesArr)
  return { groupedData, trackNodesArr }
}

const groupByIsDash = (data: TrackNode[]) => {
  const result: TransformTrackNode[] = []
  let currentGroup: TransformTrackNode | null = null

  data.forEach((item) => {
    if (!currentGroup || currentGroup.isDash !== item.isDashToNextPoint) {
      // 如果没有当前组或当前组的isDash与当前item的isDash不同，开始一个新组
      currentGroup = {
        isDash: item.isDashToNextPoint as boolean,
        list: [],
      }
      result.push(currentGroup)
    }
    // 将当前item添加到当前组
    currentGroup.list.push(item)
  })

  result.forEach((item, index) => {
    if (index > 0) {
      const preItemList = result[index - 1].list
      const lastItem = { ...preItemList[preItemList.length - 1] }
      lastItem.isDashToNextPoint = item.list[0].isDashToNextPoint
      item.list.unshift(lastItem)
    }
  })
  return result
}

onMounted(() => {
  EventBus.$on('toggleShipInfoDialog', (val: boolean) => {
    visible.value = val
  })
  EventBus.$on(
    'showShipInfo',
    async ({
      baseInfo,
      isDialogInRight,
    }: {
      baseInfo: ShipInfo
      isDialogInRight: boolean
    }) => {
      visible.value = true
      isRight.value = isDialogInRight
      await getShipinfo(baseInfo)
    }
  )
})

onBeforeUnmount(() => {
  EventBus.$off('toggleShipInfoDialog')
  EventBus.$off('showShipInfo')
})
</script>
<style lang="scss">
.ship-info-dialog-mask {
  position: relative;
  background-color: #00000000 !important;

  .p-dialog {
    position: relative;
    max-height: calc(100vh - 32px);
    padding: 16px 8px !important;
    background-color: #000000cc !important;

    .p-dialog-header {
      padding: 0;
      margin-bottom: 16px;
      cursor: move;
      background-color: transparent !important;
    }

    .p-dialog-content {
      padding: 0 !important;
      background-color: transparent !important;

      .p-panel {
        background-color: #262626;
        border: none;

        .p-panel-header {
          .p-panel-header-actions {
            .p-button {
              background: transparent !important;

              i {
                font-size: 12px;
                color: #4a4a4a;
              }
            }
          }
        }
      }
    }
  }
}
</style>
<style lang="scss" scoped>
:deep(.round-button) {
  padding: 2px 8px;
  line-height: 13px;
  color: #727272;
  border: 1px solid #565656;
  border-radius: 12px;
  transform: scale(0.9);

  &:hover {
    color: #929292;
    border-color: #969696;
  }
}

.triangle-right {
  position: absolute;
  right: -3px;
  width: 0;
  height: 0;
  border-top: 3px solid transparent;
  border-bottom: 3px solid transparent;
  border-left: 6px solid #565656;
}
</style>
