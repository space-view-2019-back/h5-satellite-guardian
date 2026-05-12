<template>
  <div :id="mapId" :key="Date.now()" class="h-full w-full"></div>
</template>

<script lang="ts" setup>
import { useAppStore } from '@/store'
import MapUtil from '@/utils/mapUtil'

const props = defineProps<{
  mapId?: string
}>()

const appStore = useAppStore()
const mapId = computed(() => props.mapId || 'map-mobile')

onMounted(() => {
  MapUtil.instance().initMap(mapId.value)
})

onBeforeUnmount(() => {
  MapUtil.instance().destroyInstance()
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
