<template>
  <div class="w-full" :class="[theme.theme]">
    <AppMain />
  </div>
</template>

<script setup lang="ts">
import { useThemeStore } from '@/store/modules/theme'

import AppMain from './components/AppMain/index.vue'

const theme = useThemeStore()
</script>
