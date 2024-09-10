<template>
  <div class="y-m9 data-management w-full">
    <Search />
    <Tool />
    <Table :width="_width" />

    <!-- 监控配置 -->
    <MonitorConfig />

    <ConfirmPopup />

    <!-- 文件上传 -->
    <FileUpload />
  </div>
</template>

<script setup lang="ts">
import { useAppStore } from '@/store/modules/app'
import { useConfirm } from 'primevue/useconfirm'

import FileUpload from './components/FileUpload.vue'
import MonitorConfig from './components/MonitorConfig.vue'
import Search from './components/Search.vue'
import Table from './components/Table.vue'
import Tool from './components/Tool.vue'
import { useGetWidth } from './hooks/index'

const confirm = useConfirm()

const app = useAppStore()

/**
 * 动态宽度
 */
const _width = useGetWidth()
</script>

<style scoped lang="scss">
.data-management {
  padding: 12px;
  background-color: $baseBGCColor;
  border: 1px solid $borderColor;
  border-radius: $tabRadius;
}
</style>
