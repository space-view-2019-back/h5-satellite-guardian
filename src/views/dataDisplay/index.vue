<template>
  <div class="data-display y-m9 w-full">
    <Search />

    <div class="main w-full overflow-hidden" :style="{ width: Width + 'px' }">
      <SatelliteCount :width="Width" />
      <div class="xx pack-param flex">
        <PackCount class="flex-1" :width="Width" />
        <ParamCount class="y-ml8 flex-1" :width="Width" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import PackCount from './components/PackCount.vue'
import ParamCount from './components/ParamCount.vue'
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
  height: 1000px;
  padding: 12px;
  margin-top: 8px;
  background-color: #29282d;
  border-radius: $tabRadius;

  .pack-param {
    height: 398px;
    margin-top: 8px;
  }
}
</style>
