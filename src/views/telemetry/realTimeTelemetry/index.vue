<template>
  <div class="y-flex-1">
    <!-- 参数头 -->
    <ConstellationPageHeader @change-show-pager-main="changeShowPagerMain">
      <!-- 圈次 -->
      <div class="circle-times flex h-full items-center">
        <div class="status mr-3 flex items-center">
          <div
            class="cursor-pointer select-none"
            @click="showSelectCircleTimes"
          >
            MV03_2407111143
          </div>
          <div class="mx-2">|</div>
          <div class="label text-xs">已过境:</div>
          <div class="time text-xs">1707分20秒</div>
        </div>
        <div class="control mr-3 flex items-center">
          <img
            src="@/assets/icons/exhibitionhall.svg"
            class="mr-3 cursor-pointer"
            alt="exhibitionhall"
          />
          <img
            src="@/assets/icons/reset.svg"
            class="mr-3 cursor-pointer"
            alt="reset"
          />
          <span class="speed">1X</span>
        </div>
      </div>

      <template #footer>
        <div class="pager-header-main mt-3 px-3" v-if="showPagerMain">
          <ConstellationParam :checkboxList="satelliteParamList" />
        </div>
      </template>
    </ConstellationPageHeader>

    <div class="telemetry-parameter-body flex">
      <!-- 遥测参数 -->
      <div class="telemetry-parameter-content flex-auto">
        <!--  遥测帧 -->
        <TelemetryFrame />
        <!-- 遥测参数表 -->
        <TelemetryParameter
          :check-parameter="satelliteParamList"
          :style="{ height: tableHeight + 'px' }"
          @remove-param="removeParam"
          class="base-border"
          :class="{ 'base-border': !satelliteParamList.length }"
        />
      </div>

      <!-- 图表分组 -->
      <ChartGrouping :tableHeight="chartGroupHeight" />
    </div>
    <!-- 选择圈次 -->
    <CircleTimesDialog />
  </div>
</template>
<script lang="ts" setup>
import ConstellationPageHeader from '@/components/ConstellationPageHeader/index.vue'
import { useWebSocketStore } from '@/store/modules/webSocketStore'
import Emits from '@/utils/eventbus'

import ChartGrouping from './components/ChartGrouping.vue'
import CircleTimesDialog from './components/CircleTimesDialog.vue'
import ConstellationParam from './components/ConstellationParam.vue'
import TelemetryFrame from './components/TelemetryFrame.vue'
import TelemetryParameter from './components/TelemetryParameter.vue'
import { useQueryAuthedParamGroup, useSatelliteParam } from './hooks/index'
import { useChartGroupHeight, useTableHeight } from './hooks/useTable'

const socket = useWebSocketStore()

// 获取所有卫星参数
useQueryAuthedParamGroup()

// 表格高度
const tableHeight = useTableHeight()

// 曲线分组高度
const chartGroupHeight = useChartGroupHeight()

// 卫星参数 , 复选框参数 , 复选框勾选曲线函数
const { satelliteParam, satelliteParamList, removeParam } = useSatelliteParam()

onBeforeMount(() => {
  socket.connect()
})

// 展开面包屑
const showPagerMain = ref(false)
const changeShowPagerMain = (show: boolean) => {
  showPagerMain.value = show
}

// 展示圈次选择框
const showSelectCircleTimes = () => {
  Emits.$emit('showSelectCircleTimes')
}
</script>

<style lang="scss" scoped>
.circle-times {
  .status {
    height: 32px;
    padding: 4px 8px;
    background-color: #343436;
    border-radius: 24px;
  }

  .speed {
    display: inline-block;
    width: 32px;
    height: 32px;
    line-height: 32px;
    color: #a9dfd8;
    text-align: center;
    cursor: pointer;
    user-select: none;
    background-color: #343436;
    border-radius: 50%;
  }
}
</style>
