<template>
  <div id="map" :key="Date.now()" class="absolute z-0 h-full w-full"></div>
</template>

<script lang="ts" setup>
import { useAppStore } from '@/store'
import MapUtil from '@/utils/mapUtil'

const appStore = useAppStore()

watch(
  () => appStore.sidebarWidth,
  () => {
    MapUtil.instance().map?.invalidateSize()
  }
)

onMounted(() => {
  MapUtil.instance().initMap()
})

onBeforeUnmount(() => {
  MapUtil.instance().destroyInstance()
})
</script>

<style lang="scss" scoped></style>
