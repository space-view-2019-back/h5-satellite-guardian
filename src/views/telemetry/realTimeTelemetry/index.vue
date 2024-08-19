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
          <div class="mr-3 cursor-pointer">
            <svg-icon
              icon-class="exhibitionhall"
              size="30px"
              :color="themeStore.PrimaryColor"
            />
          </div>
          <div class="mr-3 cursor-pointer">
            <svg-icon
              icon-class="reset"
              size="30px"
              :color="themeStore.PrimaryColor"
            />
          </div>
          <span class="speed" :style="{ color: themeStore.PrimaryColor }">
            1X
          </span>
        </div>
      </div>

      <template #footer>
        <div class="pager-header-main my-3 px-3" v-if="showPagerMain">
          <ConstellationParam
            :checkboxList="satelliteParamList"
            :setCheckAll="setCheckAll"
          />
        </div>
      </template>
    </ConstellationPageHeader>

    <!-- 主体 -->
    <div class="telemetry-parameter-body flex" v-auto-animate>
      <!-- 遥测参数 -->
      <div class="telemetry-parameter-content relative flex-1 overflow-hidden">
        <!--  遥测帧 -->
        <TelemetryFrame :width="telemetryParameterWidth" />
        <!-- 遥测参数表 -->
        <TelemetryParameter
          :isShowCurveGroup="isShowCurveGroup"
          :check-parameter="satelliteParamList"
          :style="{ height: paramModelHeight + 'px' }"
          @remove-param="removeParam"
          class="base-border"
          :class="{ 'base-border': !satelliteParamList.length }"
        />

        <!-- 通知 -->
        <Notification />
      </div>

      <!-- 图表分组 -->
      <ChartGrouping
        :tableHeight="chartGroupHeight"
        v-show="isShowCurveGroup"
        class="overflow-hidden"
      />
    </div>
    <!-- 选择圈次 -->
    <CircleTimesDialog />

    <!-- 收藏 -->
    <CollectDialog />

    <!-- 设置分组弹窗 -->
    <SetCurveGroupDialog />
  </div>
</template>
<script lang="ts" setup>
import ConstellationPageHeader from '@/components/ConstellationPageHeader/index.vue'
import SvgIcon from '@/components/SvgIcon/index.vue'
import { useAppStore } from '@/store/modules/app'
import { useRealTimeTelemetryStore } from '@/store/modules/realTimeTelemetry'
import { useThemeStore } from '@/store/modules/theme'
import Emits from '@/utils/eventbus'

import { useGetWidth } from '../hooks/index'
import ChartGrouping from './components/ChartGrouping.vue'
import CircleTimesDialog from './components/CircleTimesDialog.vue'
import CollectDialog from './components/CollectDialog.vue'
import ConstellationParam from './components/ConstellationParam.vue'
import Notification from './components/Notification.vue'
import SetCurveGroupDialog from './components/SetCurveGroupDialog.vue'
import TelemetryFrame from './components/TelemetryFrame.vue'
import TelemetryParameter from './components/TelemetryParameter.vue'
import { useGetQuerySubscribeParamGroup } from './hooks/collect'
import { useQueryAuthedParamGroup, useSatelliteParam } from './hooks/index'
import { useChartGroupHeight, useParamModelHeight } from './hooks/useTable'
import { useWebsocket } from './hooks/useWebsocket'

const app = useAppStore()
const RTTStore = useRealTimeTelemetryStore()
const themeStore = useThemeStore()

// 长连接
useWebsocket()

// 获取所有卫星参数
useQueryAuthedParamGroup()

// 表格高度
const paramModelHeight = useParamModelHeight()

// 曲线分组高度
const chartGroupHeight = useChartGroupHeight()

// 卫星参数 , 复选框参数 , 复选框勾选曲线函数
const { satelliteParam, satelliteParamList, removeParam, setCheckAll } =
  useSatelliteParam()

// 展开面包屑
const showPagerMain = ref(false)
const changeShowPagerMain = (show: boolean) => {
  showPagerMain.value = show
}

watch([() => app.satellite?.id], () => {
  RTTStore.setCheckAll(false)
})

// 展示圈次选择框
const showSelectCircleTimes = () => {
  Emits.$emit('showSelectCircleTimes')
}

/**
 * 是否展示图表组
 */
const isShowCurveGroup = computed(() => {
  const satelliteId = app.satellite?.id || ''
  return Boolean(
    RTTStore.curveGroup[satelliteId] && RTTStore.curveGroup[satelliteId].length
  )
})

/**
 * 动态宽度
 */
const _width = useGetWidth()
const telemetryParameterWidth = computed(() => {
  if (isShowCurveGroup.value) {
    return _width.value - window.innerWidth * 0.34 - 10
  }
  return _width.value
})

// 获取已设置的分组
useGetQuerySubscribeParamGroup()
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
