<script setup lang="ts">
import { useAppStore } from '@/store/modules/app'
import { onMounted, ref } from 'vue'

import PanelMenu from './PanelMenuInSatelliteGuardian.vue'

const isExpand = ref(false)
let time = -1
let expandTimer: any = 0
const app = useAppStore()

// 循环获取宽度
const deepGetWidth = () => {
  const width = document.getElementById('main-sidebar')?.clientWidth || 0
  app.sidebarWidth = width
  if (time + 500 < new Date().getTime()) {
    cancelAnimationFrame(expandTimer)
    return
  }
  expandTimer = requestAnimationFrame(deepGetWidth)
}
onMounted(() => {
  // 获取当前时间
  time = new Date().getTime()
  cancelAnimationFrame(expandTimer)
  // 启动动画
  expandTimer = requestAnimationFrame(deepGetWidth)
})

const handleMouseEnter = () => {
  if (isPeg.value) {
    isExpand.value = true
    return
  }
  isExpand.value = true

  // 获取当前时间
  time = new Date().getTime()
  cancelAnimationFrame(expandTimer)
  // 启动动画
  expandTimer = requestAnimationFrame(deepGetWidth)
}
const handleMouseLeave = () => {
  if (isPeg.value) {
    isExpand.value = true
    return
  }
  // 获取当前时间
  time = new Date().getTime()
  cancelAnimationFrame(expandTimer)
  // 启动动画
  expandTimer = requestAnimationFrame(deepGetWidth)
  isExpand.value = false
}

const isPeg = ref(false)
const peg = () => {
  isPeg.value = !isPeg.value
}
</script>

<template>
  <div
    class="sidebar y-w200 base-color y-transition h-screen select-none"
    id="main-sidebar"
    :class="{ retract: !isExpand }"
    @mouseenter="handleMouseEnter"
    @mouseleave="handleMouseLeave"
  >
    <div class="logo flex items-center justify-center text-center">
      <img
        src="@/assets/icons/logo.svg"
        class="y-w80 y-transition inline-block"
        alt="logo"
        :class="{ hideAnimate: !isExpand }"
      />
      <img
        src="@/assets/icons/base-logo.svg"
        class="y-w80 y-transition inline-block"
        alt="logo"
        :class="{ hideAnimate: isExpand }"
      />
    </div>
    <PanelMenu :is-expand="isExpand" />
    <div class="footer">
      <div
        class="cart-button"
        @click="peg"
        :class="{ 'active-cart-button': isPeg }"
      >
        <img src="@/assets/icons/peg.svg" alt="钉住" />
        <span class="whitespace-nowrap text-xs font-normal" v-if="isExpand">
          钉住
        </span>
      </div>
      <div class="cart-button">
        <img src="@/assets/icons/exit.svg" alt="退出" />
        <span class="whitespace-nowrap text-xs font-normal" v-if="isExpand">
          退出
        </span>
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.sidebar {
  display: flex;
  flex-direction: column;
  padding: 0 18px;

  .home {
    height: 36px;
  }
}

.logo {
  position: relative;
  height: 105px;
  margin-top: 32px;
  margin-bottom: 54px;
  overflow: hidden;

  img {
    transform: translateX(-43%) scale(1.2);

    &:first-child {
      height: 34px;
      transform: translateX(50%);
    }
  }
}

.footer {
  height: 164px;
}

.retract {
  width: 72px !important;
}
</style>
