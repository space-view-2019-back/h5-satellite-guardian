<template>
  <router-view />
  <PvToast />
</template>

<script setup lang="ts">
import { useThemeStore } from '@/store/modules/theme'
import ToastUtil from '@/utils/toastUtil'
import { useToast } from 'primevue/usetoast'
import { onMounted } from 'vue'

onMounted(() => {
  useThemeStore()
  ToastUtil.init(useToast())
})
</script>

<style lang="scss">
@import '@/styles/scss/dark';
</style>
