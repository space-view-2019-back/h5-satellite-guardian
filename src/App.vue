<template>
  <router-view />
  <PvToast />
</template>

<script setup lang="ts">
import ToastUtil from '@/utils/toastUtil'
import { useToast } from 'primevue/usetoast'
import { onMounted } from 'vue'

onMounted(() => {
  ToastUtil.init(useToast())
})
</script>
