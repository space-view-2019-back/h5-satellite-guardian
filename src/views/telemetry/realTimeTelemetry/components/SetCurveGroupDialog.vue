<template>
  <div>
    <Dialog
      v-model:visible="visible"
      modal
      header="曲线分组显示"
      :style="{ width: '40%' }"
      pt:root:class="collect-dialog "
    >
      <div class="from p-3 px-10">
        <div class="from-item flex items-center">
          <div class="label mr-6 text-xs">分组组</div>
          <CustomSelect :options="options" v-model="collect" placeholder="" />
        </div>

        <div class="footer mt-10 flex justify-end">
          <Button
            label="取消"
            class="mr-2"
            severity="secondary"
            @click="clone"
          />
          <Button label="确定" severity="info" @click="submit" />
        </div>
      </div>
    </Dialog>
  </div>
</template>

<script setup lang="ts">
import CustomSelect from '@/components/CustomSelect/index.vue'
import { useAppStore } from '@/store/modules/app'
import { useRealTimeTelemetryStore } from '@/store/modules/realTimeTelemetry'
import Emits from '@/utils/eventbus'
import { getUUID } from '@/utils/globalFunction'
import { ref } from 'vue'

const RTTStore = useRealTimeTelemetryStore()
const app = useAppStore()

const visible = ref(false)

const collect = ref({ label: '默认当前分组', id: 'default' })

const options = ref([
  { label: '默认当前分组', id: 'default' },
  { label: '默认当前分组2', id: 'default2' },
])

const currentRow = ref<any>()
onBeforeMount(() => {
  Emits.$on('showCurveGroupDialog', (data: any) => {
    currentRow.value = data
    visible.value = true
  })
})

onBeforeUnmount(() => {
  Emits.$off('showCurveGroupDialog')
})

const clone = () => {
  visible.value = false
}

const submit = () => {
  if (!app.satellite?.id) return
  RTTStore.pushCurveGroup(app.satellite?.id, {
    groupName: currentRow.value.parent,
    params: [currentRow.value.data],
    id: getUUID(),
  })
  visible.value = false
}
</script>

<style scoped lang="scss">
.collect-dialog {
  .p-dialog-header {
    .p-dialog-title {
      font-size: 16px;
    }
  }
}
</style>
