<template>
  <div class="data-display y-m9 w-full">
    <Search />
    <div class="main w-full overflow-hidden" :style="{ width: Width + 'px' }">
      <SatelliteCount :width="Width" />
      <PackCount class="y-mt8" :width="Width" />
    </div>
  </div>
</template>

<script setup lang="ts">
import PackCount from './components/PackCount.vue'
import SatelliteCount from './components/SatelliteCount.vue'
import Search from './components/Search.vue'
import { useGetWidth } from './hooks/index'

/**
 * 动态宽度
 */
const _width = useGetWidth()
const Width = computed(() => {
  return _width.value
})
</script>

<style scoped lang="scss">
.main {
  box-sizing: border-box;
  height: 92.5vh;
  margin-top: 8px;
  background-color: #29282d;
  border-radius: $tabRadius;
}
</style>
