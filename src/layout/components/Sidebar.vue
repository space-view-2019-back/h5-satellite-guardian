<script setup lang="ts">
import { onMounted, ref } from 'vue'

import PanelMenu from './PanelMenu.vue'

const isExpand = ref(false)
const handleMouseEnter = () => {
  isExpand.value = true
}
const handleMouseLeave = () => {
  if (isPeg.value) {
    isExpand.value = true
    return
  }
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
  padding: 0 18px;
  display: flex;
  flex-direction: column;
  .home {
    height: 36px;
  }
}
.logo {
  position: relative;
  overflow: hidden;
  margin-top: 32px;
  height: 105px;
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
