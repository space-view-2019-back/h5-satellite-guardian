<template>
  <div class="track-bar">
    <Button class="play-button" @click="handlePlay">
      <svg-icon size="32px" :icon-class="isPaly ? 'pause' : 'play'" />
    </Button>
    <div class="speed-button">
      <div class="speed-select flex justify-center">
        <Slider
          orientation="vertical"
          @change="changeSpeed"
          v-model="speed"
          :min="1"
          :max="5"
          class="mt-2 h-10"
        />
      </div>
      <svg-icon size="20px" icon-class="speed" />
    </div>
    <div class="time-select">
      <Slider
        :min="0"
        :max="100"
        :model-value="timeProgress"
        @change="changeProgress"
      />
      <div
        v-for="item in simplifiedPoints"
        :key="item.index"
        class="pointer-events-none absolute -left-1 flex w-4"
        :style="{
          marginLeft: item.percent * 100 + '%',
        }"
      >
        <div
          v-show="item.isComing && timeProgress > 0"
          class="timestamp-bg"
        ></div>
        <div
          v-show="item.isComing && timeProgress > 0"
          class="timestamp-content"
        >
          {{ item.timestamp }}
        </div>
        <svg-icon
          v-show="!item.isComing || timeProgress == 0"
          size="8px"
          style="transform: translate(-18%, -18%)"
          icon-class="frame"
        />
        <svg-icon
          class="blinking"
          v-show="item.isComing && timeProgress > 0"
          size="16px"
          style="z-index: 1; transform: translate(-32%, -32%)"
          icon-class="frame-active"
        />
      </div>
      <div class="flex justify-between">
        <span class="time-select-text select-none">
          {{ timeRanges[0] }}
        </span>
        <span class="time-select-text select-none">
          {{ timeRanges[1] }}
        </span>
      </div>
    </div>
    <Button
      @click="closeTrackBar"
      icon="pi pi-times"
      text
      rounded
      class="close-button"
    />
  </div>
</template>

<script lang="ts" setup>
import { useAisStore } from '@/store'
import EventBus from '@/utils/eventbus'
import MapUtil from '@/utils/mapUtil'
import { cloneDeep, debounce } from 'lodash-es'

const aisStore = useAisStore()
const speed = ref(1)
const timeProgress = computed(() => aisStore.timeProgress)
const isPaly = ref(false)

const closeTrackBar = () => {
  EventBus.$emit('showTrackBar', false)
  aisStore.setTimeProgress(0)
  MapUtil.instance().initMap('map', false)
  if (aisStore.lastShipFilter.geom) {
    const json = JSON.parse(aisStore.lastShipFilter.geom)
    MapUtil.instance().drawPolygonByJson(json.coordinates[0])
  }
  // 恢复视图
  resetView()
}

// 恢复视图
const resetView = () => {
  const { zoom, center } = aisStore
  MapUtil.instance().map?.flyTo(center, zoom, {
    duration: 1.2,
  })
}

const handlePlay = () => {
  isPaly.value = !isPaly.value
  MapUtil.instance().controlTrack((marker: any) => {
    console.log(marker)
    if (isPaly.value) {
      marker.start()
    } else {
      marker.pause()
    }
  })
}

const changeSpeed = debounce((value: number) => {
  console.log(value)
  MapUtil.instance().updateDurations(value)
}, 300)

const changeProgress = debounce((value: number) => {
  const progress = MapUtil.instance().changeProgress(value)
  aisStore.setTimeProgress(progress)
}, 200)

const timeRanges = ref(['0000-00-00 00:00:00', '0000-00-00 00:00:00'])

const simplifiedPoints = computed(() => aisStore.simplifiedPoints)

watch(
  () => aisStore.timeProgress,
  (val) => {
    const simplifiedPoints = cloneDeep(aisStore.simplifiedPoints)

    if (val === 0) {
      simplifiedPoints.forEach((item, idx) => {
        item.isComing = idx === 0
      })
      aisStore.updateSimplifiedPoints(simplifiedPoints)
      return
    }
    let found = false

    // 遍历simplifiedPoints数组
    simplifiedPoints.forEach((item) => {
      // 非第一个点，循环
      if (!found && item.percent > timeProgress.value / 100) {
        // 找到第一个大于currentIndex的item，将其isComing设置为true
        item.isComing = true
        found = true // 一旦找到符合条件的，标记为true，后续不再更新
      } else {
        // 其他所有元素isComing设置为false
        item.isComing = false
      }
    })

    aisStore.updateSimplifiedPoints(simplifiedPoints)
  },
  { immediate: true }
)

onMounted(() => {
  EventBus.$on('handleIsPaly', (show: boolean) => {
    isPaly.value = show
  })
  // 计算时间
  timeRanges.value = [
    aisStore.trackNodesArr[0].timestamp,
    aisStore.trackNodesArr[aisStore.trackNodesArr.length - 1].timestamp,
  ]
})
onBeforeUnmount(() => {
  EventBus.$off('handleIsPaly')
  aisStore.setTimeProgress(0)
  aisStore.setCurrentIndex(0)
  aisStore.setTrackNodesArr([])
  MapUtil.instance().initMap('map', false)
  // 如果是每日统计情况下，要调用每日统计数据
  // if (aisStore.isDailyStatistics) {
  //   EventBus.$emit('queryShip')
  // }
})
</script>
<style lang="scss">
@keyframes blink {
  0%,
  20%,
  40%,
  60%,
  80% {
    opacity: 0.5; /* 0.3秒内闪烁5次 */
  }

  10%,
  30%,
  50%,
  70%,
  90% {
    opacity: 1;
  }

  100% {
    opacity: 1; /* 1秒间隔时保持可见 */
  }
}

.blinking {
  animation: blink 2s infinite;
}
</style>
<style lang="scss" scoped>
.track-bar {
  position: absolute;
  bottom: 16px;
  left: 50%;
  z-index: 10;
  display: flex;
  gap: 12px;
  align-items: center;
  width: 50%;
  height: 32px;
  background-color: #8e8e8e;
  border-radius: 26px;
  transform: translateX(-50%);

  .timestamp-bg,
  .timestamp-content {
    position: absolute;
    z-index: 1;
    width: 127px;
    height: 19px;
    font-size: 12px;
    line-height: 19px;
    background-color: #2bbcab;
    border-radius: 4px;
    transform: translate(-50%, -160%);
  }

  .timestamp-content {
    z-index: 2;
    width: 126px;
    height: 19px;
    margin-left: 1px;
    text-align: center;
    white-space: nowrap;
    background-color: #030303;
    border-top-left-radius: 6px;
    border-bottom-left-radius: 6px;
    transform: scaleY(1.02) translate(-50%, -157%);
  }

  .play-button {
    padding: 0;
    margin-left: -2px;
    background-color: unset !important;
    border: unset !important;
  }

  .speed-button {
    position: relative;
    width: 20px;
    height: 20px;

    .svg-icon {
      position: absolute;
      bottom: 0;
      left: 0;
      z-index: 9;
    }

    .speed-select {
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background-color: #fff;
      border-radius: 10px;
      transition: height 0.3s;

      :deep(.p-slider-vertical) {
        min-height: 20px !important;

        .p-slider-handle {
          width: 7px !important;
          height: 7px !important;
          margin-bottom: -4px !important;
          margin-left: -3px !important;
          background-color: #29282d;

          &:focus-visible {
            outline: 3px solid rgba($color: #29282d, $alpha: 20%);
            outline-offset: 0;
          }
        }

        .p-slider-range {
          background-color: transparent !important;
        }
      }

      :deep(.p-slider) {
        --p-slider-track-size: 1px;

        &::after,
        &::before {
          display: none;
        }
      }
    }

    &:hover .speed-select {
      height: 76px;
    }
  }

  .time-select {
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;

    :deep(.p-slider) {
      position: relative;
      height: 4px;
      cursor: pointer;
      background-color: #d9d9d9;
      border-radius: 2px !important;

      &::before {
        display: none;
      }

      &::after {
        display: none;
      }

      .p-slider-range {
        background-color: #29282d !important;
      }

      .p-slider-handle {
        display: none;
      }
    }

    .time-select-text {
      margin-bottom: -4px;
      color: #29282d;
      letter-spacing: normal;
    }
  }

  .close-button {
    color: #29282d;

    &:hover {
      color: #1a191d;
    }
  }
}
</style>
