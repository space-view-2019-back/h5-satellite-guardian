<template>
  <div id="map" class="absolute z-0 h-full w-full"></div>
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
</script>

<style lang="scss" scoped></style>
