<template>
  <div>
    <ConfirmDialog class="loading-dialog" />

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
              <svg-icon size="16px" icon-class="dataset" />
            </div>
            <div class="ml-4 flex-1">
              <div class="text-sm">每日统计</div>
              <div class="text-[#727272]">Daily statistics</div>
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
        <div class="flex flex-col gap-3 rounded-xl bg-[#262626] px-4 py-3">
          <div
            class="flex h-8 items-center justify-between"
            :class="{ 'animate__animated animate__shakeX': animate }"
          >
            <span class="w-20">选择卫星</span>
            <TreeSelect
              :options="satelliteOptions"
              v-model="selectedValue"
              selectionMode="single"
              class="daily-statistics-tree-select ml-1 w-48 flex-1"
              placeholder="请选择卫星"
            />
          </div>
          <div class="flex h-8 items-center justify-between">
            <span class="w-20">日期</span>
            <DatePicker
              :invalid="!date"
              class="ml-1 h-7 flex-1"
              v-model="date"
            />
          </div>
          <div class="flex h-8 items-center justify-between">
            <Button class="second" @click="adjustDay(-1)" label="前一天" />
            <Button class="second" @click="adjustDay(1)" label="后一天" />
            <Button class="primary" @click="queryShip" label="查询" />
          </div>
        </div>
      </template>
    </Dialog>
  </div>
</template>

<script lang="ts" setup>
import AisAPI from '@/api/sat-ais-handle/AisAPI'
import SvgIcon from '@/components/SvgIcon/index.vue'
import { useAisStore, useAppStore } from '@/store'
import EventBus from '@/utils/eventbus'
import MapUtil from '@/utils/mapUtil'
import ToastUtil from '@/utils/toastUtil'
import dayjs from 'dayjs'
import { useConfirm } from 'primevue/useconfirm'

const app = useAppStore()
const ais = useAisStore()
const confirm = useConfirm()

const dialogPtOptions = {
  mask: {
    class: 'daily-statistics-dialog-mask', // 给 p-dialog-mask 添加自定义类
  },
}
const visible = ref(false)
/**
 * 卫星列表tree
 */
const selectedValue = ref<Record<string, boolean>>()
const satelliteOptions = computed(() => {
  return app.aisSatelliteGroupCascader.map((e) => {
    return {
      label: e.label,
      key: e.key,
      selectable: false,
      children: e.children.map((item) => {
        return {
          label: item.label,
          key: item.key,
          selectable: true,
        }
      }),
    }
  })
})
const animate = ref(false)
const queryShip = async () => {
  // 条件校验
  if (!selectedValue.value || Object.keys(selectedValue.value).length === 0) {
    animate.value = true
    setTimeout(() => {
      animate.value = false
    }, 1000)
    return
  }

  // 只能查询过去的时间
  if (date.value > new Date()) {
    ToastUtil.error('不能查询未来的数据')
    return
  }

  const dateString = dayjs(date.value).format('YYYY-MM-DD')
  const satelliteId = Object.keys(selectedValue.value)[0].split('@')[1]

  confirm.require({
    message: '数据加载中...',
    header: '',
    icon: 'pi pi-spin pi-spinner-dotted',
  })

  try {
    const { status, info } = await AisAPI.dayTotal(satelliteId, dateString)
    if (status) {
      if (info.length === 0) {
        ToastUtil.info('没有查询到船舶')
      }
      ais.setDailyStatisticsShipCount(info.length)
      MapUtil.instance().addDailyShip(info)
    }
  } finally {
    confirm.close()
  }
}

const date = ref(new Date())
// 调整天
const adjustDay = (day: number) => {
  const currentDateInSeconds = Math.floor(date.value.getTime() / 1000)
  let newTimestamp = currentDateInSeconds + day * 60 * 60 * 24
  if (newTimestamp > Math.floor(Date.now() / 1000)) {
    ToastUtil.error('不能查询未来的数据')
    return
  } else {
    date.value = new Date(newTimestamp * 1000)
  }
  queryShip()
}

const closeDialog = () => {
  visible.value = false
  EventBus.$emit('closeAll')
}

onMounted(() => {
  EventBus.$on('handleDataset', (val: boolean) => {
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
  EventBus.$on('queryShip', () => {
    visible.value = true
    nextTick(queryShip)
  })
})

onBeforeUnmount(() => {
  EventBus.$off('handleDataset')
  EventBus.$off('queryShip')
})

watchEffect(() => {
  ais.setIsDailyStatistics(visible.value)
})
</script>
<style lang="scss">
.daily-statistics-dialog-mask {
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

      .daily-statistics-tree-select {
        border-radius: unset;
      }
    }
  }
}
</style>
<style lang="scss" scoped>
:deep(.p-button) {
  padding: 4px 13px;
  border-color: transparent !important;
  border-radius: 4px;

  &.second {
    color: #888686;
    background-color: #3a3a3a !important;

    &:hover {
      color: #fff;
      background-color: #4a4a4a !important;
      border-color: #fff !important;
    }
  }

  &.primary {
    color: #888686;
    background-color: #262626 !important;
    border: 1px solid #888686 !important;
    border-radius: 6px;

    &:hover {
      color: #fff;
      background-color: #363636 !important;
      border-color: #fff !important;
    }
  }
}
</style>
