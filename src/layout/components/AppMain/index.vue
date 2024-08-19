<template>
  <section class="app-main dark-themes flex h-screen overflow-hidden">
    <Sidebar class="rounded-r-xl" />
    <router-view>
      <template #default="{ Component, route }">
        <transition
          enter-active-class="animate__animated animate__fadeIn"
          mode="out-in"
          :class="isDataPlatform ? '' : 'y-pd10'"
        >
          <component :is="Component" :key="route.path" class="app-content" />
        </transition>
      </template>
    </router-view>
  </section>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'

import Sidebar from '../sidebar/index.vue'

const isDataPlatform = computed(() => useRoute().meta.isDataPlatform)
</script>

<style lang="scss">
.app-main {
  background-color: $appBGCColor;
}
</style>
