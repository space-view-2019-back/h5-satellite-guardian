<template>
  <section class="app-main dark-themes flex h-screen overflow-hidden">
    <!-- <Sidebar /> -->
    <router-view>
      <template #default="{ Component, route }">
        <transition
          enter-active-class="animate__animated animate__fadeIn"
          mode="out-in"
          class="flex-1 overflow-hidden p-2"
        >
          <component :is="Component" :key="route.path" class="app-content" />
        </transition>
      </template>
    </router-view>
  </section>
</template>

<script setup lang="ts">
// import Sidebar from '../sidebar/index.vue'
</script>

<style lang="scss">
.app-main {
  background-color: $appBGCColor;
}
</style>
