<template>
  <div :style="computedStyle" class="relative p-0">
    <Map />
    <MapControl />
    <MapTools />
  </div>
</template>

<script lang="ts" setup>
import { aisAuthedSatelliteGroup } from '@/api/sat-basic/UserModel'
import { useAppStore } from '@/store'

import Map from './components/Map.vue'
import MapControl from './components/MapControl.vue'
import MapTools from './components/MapTools.vue'

const appStore = useAppStore()
const computedStyle = computed(() => {
  return {
    width: `calc(100vw - ${appStore.sidebarWidth}px)`,
    height: `100%`,
    padding: `0 !important`,
  }
})
onBeforeMount(async () => {
  // 获取用户卫星星座信息
  const res = await aisAuthedSatelliteGroup()
  appStore.setSatelliteGroup(res.info, 'ais')
})
</script>

<style lang="scss" scoped></style>
<style lang="scss">
// input
.p-inputtext {
  font-size: 12px !important;
}
// datepicker
.p-datepicker {
  .p-inputtext {
    font-size: 12px !important;
  }
}

// mini尺寸按钮
.button-mini {
  width: 32px;
  height: 24px;
  padding: 0 !important;
  border-radius: 5px !important;
}
// panel
.p-panel {
  .p-panel-header {
    padding: 2px 18px !important;
  }

  .p-panel-content {
    padding: 0 16px 12px !important;

    .panel-inner {
      .p-panel-header {
        padding: 0 0 0 2px !important;
      }

      .p-panel-content {
        padding: 0 0 0 24px !important;
      }
    }
  }
}

// tooltip
.p-tooltip {
  &.p-tooltip-left .p-tooltip-arrow {
    margin-right: 8px !important;
    border-left-color: #1c1c1c;
  }

  &.p-tooltip-right .p-tooltip-arrow {
    margin-left: 8px !important;
    border-right-color: #1c1c1c;
  }

  &.p-tooltip-top .p-tooltip-arrow {
    border-top-color: #1c1c1c;
  }

  &.p-tooltip-bottom .p-tooltip-arrow {
    border-bottom-color: #1c1c1c;
  }

  .p-tooltip-text {
    margin-right: 8px !important;
    color: #fff !important;
    background-color: #1c1c1c !important;
  }
}
// slider
.p-slider {
  position: relative;

  &::before {
    position: absolute;
    top: 50%;
    left: 0;
    width: 6px;
    height: 6px;
    content: '';
    background-color: #565656;
    border-radius: 50%;
    transform: translateY(-50%);
  }

  &::after {
    position: absolute;
    top: 50%;
    right: -2px;
    width: 6px;
    height: 6px;
    content: '';
    background-color: #565656;
    border-radius: 50%;
    transform: translateY(-50%);
  }

  .p-slider-range {
    background-color: #a9dfd8 !important;
  }

  .p-slider-handle {
    z-index: 1;
    width: 8px !important;
    height: 8px !important;
    margin-top: -4px !important;
    margin-left: -4px !important;
    background-color: #a9dfd8;

    &:focus-visible {
      outline: 3px solid rgba($color: #a9dfd8, $alpha: 20%);
      outline-offset: 0;
    }

    &::before {
      width: 8px !important;
      height: 8px !important;
      background: unset;
    }

    &:hover::before {
      background-color: #8c8c8d42 !important;
    }
  }
}

// toggleswitch
.p-toggleswitch {
  --p-toggleswitch-handle-checked-hover-background: #a9dfd8;
  --p-toggleswitch-handle-checked-background: #a9dfd8;
  --p-toggleswitch-checked-hover-background: #8c8c8d55;
  --p-toggleswitch-checked-background: #8c8c8d33;
  --p-toggleswitch-handle-background: #d9d9d9;
  --p-toggleswitch-width: 32px;
  --p-toggleswitch-handle-size: 12px;

  height: 16px !important;
  border-radius: 8px !important;
}

// ais轨迹点详情
.custom-mark {
  color: rgb(208 212 214);
  background-color: rgb(0 0 0 / 60%);
  border-color: #696969;
}

// 遮罩
.loading-dialog.p-dialog {
  background-color: transparent !important;
  border: none !important;
  box-shadow: unset !important;

  .p-dialog-header,
  .p-dialog-footer {
    display: none;
  }

  .p-dialog-content {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 200px;
    height: 120px;
    padding: 0;
    background-color: transparent !important;
  }
}
</style>
