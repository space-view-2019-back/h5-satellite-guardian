<template>
  <div id="map" :key="Date.now()" class="absolute z-0 h-full w-full"></div>
</template>

<script lang="ts" setup>
import { useAppStore } from '@/store'
import eventbus from '@/utils/eventbus'
import MapUtil from '@/utils/mapUtil'

const appStore = useAppStore()

watch(
  () => appStore.sidebarWidth,
  () => {
    if (appStore.sidebarWidth === 188 || appStore.sidebarWidth === 44) {
      MapUtil.instance().map?.invalidateSize()
    }
  }
)

const vehicleTrainId = ref('')

onMounted(() => {
  MapUtil.instance().initMap()
  eventbus.$emit('updateVehiclePosition', (id: string) => {
    vehicleTrainId.value = id
  })
  eventbus.$emit('stopUpdateVehiclePosition', () => {})
})

onBeforeUnmount(() => {
  MapUtil.instance().destroyInstance()
  eventbus.$off('updateVehiclePosition')
})
</script>

<style lang="scss" scoped>
:deep(.leaflet-control-scale-line) {
  margin-bottom: 3px;
  color: #c7c5c5;
  text-shadow: unset;
  background-color: #252527 !important;
  border: 1px solid #565656;
}
</style>
