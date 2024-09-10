<template>
  <div>
    <Dialog
      v-model:visible="visible"
      :modal="false"
      :closable="false"
      :style="{ width: '323px', border: 'none' }"
      :pt="dialogPtOptions"
    >
      <template #header>
        <div class="flex w-full flex-col">
          <div class="flex h-8 items-center">
            <div
              class="ml-4 flex h-7 w-7 items-center justify-center rounded-lg bg-[#2A2A2A]"
            >
              <svg-icon size="16px" icon-class="filter" />
            </div>
            <div class="ml-4 flex-1">
              <div class="text-sm">船舶过滤</div>
              <div class="text-[#727272]">Ship filtration</div>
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
        <div class="scroll-container flex flex-col gap-3">
          <Panel toggleable class="border-none">
            <template #header>
              <div class="flex h-full items-center">
                <span>区域</span>
                <ToggleSwitch class="ml-3" v-model="form.isArea" />
              </div>
            </template>
            <template #toggleicon="{ collapsed }">
              <i
                class="pi pi-sort-down-fill transition-all"
                :class="{ 'rotate-180': !collapsed }"
              ></i>
            </template>
            <div>
              <!-- <div class="mb-4 flex h-8 items-center justify-between">
                <span class="w-20">开始日期</span>
                <DatePicker
                  :disabled="!form.isArea"
                  class="h-7 w-full"
                  v-model="form.startDate"
                />
              </div>
              <div class="mb-4 flex h-8 items-center justify-between">
                <span class="w-20">结束日期</span>
                <DatePicker
                  :disabled="!form.isArea"
                  class="h-7 w-full"
                  v-model="form.endDate"
                />
              </div> -->
              <div class="flex h-8 items-center justify-between">
                <span class="w-20">绘制区域</span>
                <div class="flex flex-1 items-center gap-2">
                  <Button
                    :disabled="!form.isArea"
                    class="button-mini"
                    style="background: #a9dfd8; border: unset"
                    v-tooltip.top="'绘制多边形'"
                    @click="drawPolygon('Polygon')"
                  >
                    <svg-icon size="16px" icon-class="polygon" />
                  </Button>
                  <Button
                    :disabled="!form.isArea"
                    class="button-mini"
                    style="background: #a9dfd8; border: unset"
                    v-tooltip.top="'绘制矩形'"
                    @click="drawPolygon('Rectangle')"
                  >
                    <svg-icon size="16px" icon-class="rectangle" />
                  </Button>
                  <FileUpload
                    :disabled="!form.isArea"
                    chooseIcon="pi pi-cloud-upload"
                    uploadIcon="pi pi-cloud-upload"
                    ref="fileupload"
                    mode="basic"
                    url=""
                    v-tooltip.top="
                      `上传kml或shp，注：
                        1.shp需压缩成zip之后上传
                        2.文件大小不能超过1M
                        3.仅支持单个多边形的文件 
                      `
                    "
                    accept=".kml,.zip"
                    :maxFileSize="1024 * 1024 * 1"
                    @select="select"
                  />
                  <Button
                    :disabled="!form.isArea"
                    class="button-mini"
                    style="background: #a9dfd8; border: unset"
                    v-tooltip.top="'删除绘制'"
                    @click="removeDrawLayer"
                  >
                    <svg-icon size="18px" icon-class="remove" color="#000" />
                  </Button>
                </div>
              </div>
            </div>
          </Panel>
          <Panel toggleable class="border-none">
            <template #header>
              <div class="flex h-full items-center">
                <span>船只长度</span>
                <ToggleSwitch class="ml-3" v-model="form.isShipLength" />
              </div>
            </template>
            <template #toggleicon="{ collapsed }">
              <i
                class="pi pi-sort-down-fill transition-all"
                :class="{ 'rotate-180': !collapsed }"
              ></i>
            </template>
            <div>
              <div>
                <span class="text-[#c7c5c5]">总长</span>
                <div>
                  <Slider
                    :disabled="!form.isShipLength"
                    class="my-3"
                    :min="0"
                    :max="500"
                    v-model="form.shipLength"
                    range
                  />
                  <div class="mt-2 flex justify-between text-[#888686]">
                    <div
                      v-for="len in form.shipLength"
                      :key="len"
                      class="rounded border border-[#565656]/20 bg-[#3a3a3a] px-2 py-0.5"
                    >
                      {{ len }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Panel>
          <Panel toggleable class="border-none">
            <template #header>
              <div class="flex h-full items-center">
                <span>船舶类型</span>
                <ToggleSwitch class="ml-3" v-model="form.isShipType" />
              </div>
            </template>
            <template #toggleicon="{ collapsed }">
              <i
                class="pi pi-sort-down-fill transition-all"
                :class="{ 'rotate-180': !collapsed }"
              ></i>
            </template>
            <div>
              <Panel
                :collapsed="true"
                v-for="(item, index) in shipTypeTree"
                :key="item.id"
                toggleable
                class="panel-inner border-none"
              >
                <template #header>
                  <div class="flex w-full items-center justify-between">
                    <div class="flex flex-1 items-center">
                      <Checkbox
                        :disabled="!form.isShipType"
                        v-model="item.checked"
                        :indeterminate="item.indeterminate"
                        :binary="true"
                        @change="selectShip(1, index)"
                      />
                      <svg-icon
                        icon-class="ship"
                        :color="item.color"
                        class="ml-3"
                      />
                      <span class="ml-6 text-[#c7c5c5]">{{ item.name }}</span>
                    </div>
                    <div v-if="item.description" class="flex items-center px-2">
                      <i
                        v-tooltip.left="item.description"
                        style="font-size: 12px"
                        class="pi pi-info-circle text-[#c7c5c5]"
                      ></i>
                    </div>
                  </div>
                </template>
                <template #toggleicon="{ collapsed }">
                  <i
                    v-show="item.children.length > 0"
                    class="pi pi-sort-down-fill transition-all"
                    :class="{ 'rotate-180': !collapsed }"
                  ></i>
                </template>
                <div class="flex flex-col gap-4">
                  <div
                    class="flex w-full items-center justify-between"
                    v-for="e in item.children"
                    :key="e.id"
                  >
                    <div class="flex flex-1 items-center">
                      <Checkbox
                        :disabled="!form.isShipType"
                        v-model="e.checked"
                        :binary="true"
                        @change="selectShip(2, index)"
                      />
                      <span class="ml-3 text-[#c7c5c5]">{{ e.name }}</span>
                    </div>
                    <div v-if="e.description" class="flex items-center px-2">
                      <i
                        v-tooltip.left="e.description"
                        style="font-size: 12px"
                        class="pi pi-info-circle text-[#c7c5c5]"
                      ></i>
                    </div>
                  </div>
                </div>
              </Panel>
            </div>
          </Panel>
          <Panel toggleable class="border-none">
            <template #header>
              <div class="flex h-full items-center">
                <span>当前状态</span>
                <ToggleSwitch class="ml-3" v-model="form.status" />
              </div>
            </template>
            <template #toggleicon="{ collapsed }">
              <i
                class="pi pi-sort-down-fill transition-all"
                :class="{ 'rotate-180': !collapsed }"
              ></i>
            </template>
            <div class="flex gap-4">
              <div class="ml-1 flex items-center">
                <Checkbox
                  :disabled="!form.status"
                  v-model="form.statusGroup[0]"
                  :binary="true"
                  inputId="ingredient1"
                />
                <label for="ingredient1" class="ml-2">进行</label>
              </div>
              <div class="flex items-center">
                <Checkbox
                  :disabled="!form.status"
                  v-model="form.statusGroup[1]"
                  :binary="true"
                  inputId="ingredient2"
                />
                <label for="ingredient2" class="ml-2">锚定</label>
              </div>
            </div>
          </Panel>
          <Panel toggleable class="border-none">
            <template #header>
              <div class="flex h-full items-center">
                <span>船舶航程</span>
                <ToggleSwitch class="ml-3" v-model="form.isDest" />
              </div>
            </template>
            <template #toggleicon="{ collapsed }">
              <i
                class="pi pi-sort-down-fill transition-all"
                :class="{ 'rotate-180': !collapsed }"
              ></i>
            </template>
            <div>
              <!-- <div class="mb-4 flex h-8 items-center justify-between">
                <span class="w-20">起点港口</span>
                <InputText
                  size="small"
                  class="h-7 w-full"
                  :disabled="!form.isDest"
                  type="text"
                  v-model="form.startPort"
                  placeholder="港口名称"
                />
              </div> -->
              <div class="flex h-8 items-center justify-between">
                <span class="w-20">终点港口</span>
                <InputText
                  size="small"
                  class="h-7 w-full"
                  :disabled="!form.isDest"
                  type="text"
                  v-model="form.dest"
                  placeholder="港口名称"
                />
              </div>
            </div>
          </Panel>
        </div>
      </template>
    </Dialog>
  </div>
</template>

<script lang="ts" setup>
import { AreaShip } from '@/api/sat-ais-handle/types'
import SvgIcon from '@/components/SvgIcon/index.vue'
import EventBus from '@/utils/eventbus'
import MapUtil from '@/utils/mapUtil'
import ToastUtil from '@/utils/toastUtil'
import { debounce } from 'lodash-es'
import { FileUploadSelectEvent } from 'primevue/fileupload'

import { useShipTypes } from '../hooks/useShipTypes'

const { shipTypeTree, onShipTypeChange } = useShipTypes()

const dialogPtOptions = {
  mask: {
    class: 'ship-filter-dialog-mask', // 给 p-dialog-mask 添加自定义类
  },
}

const visible = ref(false)
const emit = defineEmits(['mapSelectDialogClose'])
onMounted(() => {
  EventBus.$on('handleShipFilter', (val: boolean) => {
    if (val) {
      const trackLayers = MapUtil.instance().trackLayers
      // 打开时，如果当前在轨迹显示视图中，要关闭轨迹条
      if (trackLayers.length > 0) {
        EventBus.$emit('showTrackBar', false)
      }
    }
    nextTick(() => {
      visible.value = val
    })
  })
})

onBeforeUnmount(() => {
  EventBus.$off('handleShipFilter')
})

const closeDialog = () => {
  visible.value = false
  EventBus.$emit('closeAll')
}

const form = ref({
  isArea: true,
  isShipLength: true,
  shipLength: [0, 500],
  isShipType: true,
  status: true,
  statusGroup: [true, true],
  isDest: true,
  dest: '',
})

watch(
  () => form.value,
  () => {
    handleQueryDebounce()
  },
  {
    deep: true,
  }
)

const handleQuery = () => {
  const query: AreaShip = {}
  // 区域
  if (form.value.isArea) {
    const drawLayer = MapUtil.instance().lastDrawLayer
    if (drawLayer) {
      const json = (drawLayer as L.GeoJSON).toGeoJSON()
      if (json.type === 'FeatureCollection') {
        query['geom'] = JSON.stringify(json.features[0].geometry)
      } else {
        // @ts-ignore
        query['geom'] = JSON.stringify(json.geometry)
      }
    }
  }
  // 长度
  if (form.value.isShipLength) {
    query['slStart'] = form.value.shipLength[0]
    query['slEnd'] = form.value.shipLength[1]
  }
  // 船舶类型
  if (form.value.isShipType) {
    let stList: string[] = []
    shipTypeTree.value.forEach((item) => {
      if (item.checked) {
        stList = stList.concat(item.id.toString().split(','))
      } else if (item.indeterminate) {
        item.children?.forEach((child) => {
          if (child.checked) {
            stList = stList.concat(child.id.toString().split(','))
          }
        })
      }
    })
    const list = stList.map((e) => parseInt(e))
    if (list.length > 0) {
      query['stList'] = list
    }
  }
  // 当前状态，停靠传true
  if (form.value.status) {
    if (form.value.statusGroup[0] !== form.value.statusGroup[1]) {
      query['moored'] = form.value.statusGroup[1]
    }
  }
  if (form.value.isDest && form.value.dest.trim() !== '') {
    query['dest'] = form.value.dest
  }

  EventBus.$emit('shipFilter', query)
}

const handleQueryDebounce = debounce(handleQuery, 500)

/**
 * 船舶选择
 */
const selectShip = (level: number, index: number) => {
  onShipTypeChange(level, index)
  handleQueryDebounce()
}

const drawPolygon = (type: 'Rectangle' | 'Polygon') => {
  MapUtil.instance().draw(type)
}
onMounted(() => {
  EventBus.$on('pmCreated', () => {
    handleQueryDebounce()
  })
})
onBeforeUnmount(() => {
  EventBus.$off('pmCreated')
})

const removeDrawLayer = () => {
  MapUtil.instance().removeLastDrawLayer()
  handleQueryDebounce()
}

const fileupload = ref()

const select = (e: FileUploadSelectEvent) => {
  let file = e.files[0]
  if (file) {
    let fileFormat = file.name.split('.')[1]
    if (fileFormat === 'kml') {
      MapUtil.instance().addKml(file, (success: boolean) => {
        if (success) {
          ToastUtil.success('kml文件加载成功')
          handleQueryDebounce()
        } else {
          ToastUtil.error('仅支持单个多边形的kml文件')
        }
      })
    } else if (fileFormat === 'zip') {
      MapUtil.instance().addShp(file, (success: boolean, msg?: string) => {
        if (success) {
          ToastUtil.success('shp文件加载成功')
          handleQueryDebounce()
        } else {
          ToastUtil.error(msg || '仅支持单个多边形的kml文件')
        }
      })
    } else {
      ToastUtil.error('仅支持kml或zip文件')
    }
  }
  setTimeout(() => {
    fileupload.value?.clear()
  }, 1000)
}
</script>
<style lang="scss">
.ship-filter-dialog-mask {
  align-items: flex-start !important;
  justify-content: flex-end !important;

  .p-dialog {
    position: relative;
    top: 16px;
    right: 76px;
    max-height: calc(100vh - 32px);
    padding: 16px 8px !important;
    background-color: #1a1a1a !important;

    .p-dialog-header {
      padding: 0;
      margin-bottom: 16px;
      cursor: move;
      background-color: transparent !important;
    }

    .p-dialog-content {
      padding: 0 !important;
      background-color: transparent !important;

      .scroll-container {
        height: calc(100vh - 32px - 74px - 16px);
        overflow-y: auto;
      }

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

      .p-fileupload {
        .p-button {
          width: 32px;
          height: 24px;
          background-color: #a9dfd8;
          border: none;
          border-radius: 5px;

          .p-button-icon {
            font-size: 16px;
            color: #000;
          }
        }

        .p-button-label {
          display: none;
        }

        & > span {
          display: none;
        }
      }
    }
  }
}
</style>
