<script setup lang="ts">
import { PlatformEnum } from '@/enums/PlatformEnum'
import { useRoute } from 'vue-router'

// 动态导入组件，实现按需加载
const SidebarInDataPlatform = defineAsyncComponent(
  () => import('./SidebarInDataPlatform.vue')
)
const SidebarInSatelliteGuardian = defineAsyncComponent(
  () => import('./SidebarInSatelliteGuardian.vue')
)

const route = useRoute()

// 动态选择组件
const isComponent = computed(() => {
  if (route.meta.isDataPlatform) {
    return {
      component: SidebarInDataPlatform,
      key: PlatformEnum.DataPlatform,
    }
  } else {
    return {
      component: SidebarInSatelliteGuardian,
      key: PlatformEnum.SatelliteGuardian,
    }
  }
})
</script>

<template>
  <component :is="isComponent.component" :key="isComponent.key" />
</template>
