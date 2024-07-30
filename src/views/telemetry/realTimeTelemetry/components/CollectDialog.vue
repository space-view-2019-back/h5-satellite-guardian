<template>
  <div>
    <Dialog
      v-model:visible="visible"
      modal
      header="收藏"
      :style="{ width: '40%' }"
      pt:root:class="collect-dialog"
    >
      <div class="from p-3 px-10">
        <div class="from-item flex items-center">
          <div class="label mr-6 text-xs">收藏组</div>
          <CustomSelect :options="options" v-model="collect" />
        </div>

        <div class="footer mt-10 flex justify-end">
          <Button
            label="clone"
            class="mr-2"
            severity="secondary"
            @click="clone"
          />
          <Button label="Submit" severity="info" @click="submit" />
        </div>
      </div>
    </Dialog>
  </div>
</template>

<script setup lang="ts">
import CustomSelect from '@/components/CustomSelect/index.vue'
import Emits from '@/utils/eventbus'
import { ref } from 'vue'

const visible = ref(false)

const collect = ref()

const options = ref([
  { label: 'New York', id: 'NY' },
  { label: 'Rome', id: 'RM' },
  { label: 'London', id: 'LDN' },
  { label: 'Istanbul', id: 'IST' },
  { label: 'Paris', id: 'PRS' },
])

onBeforeMount(() => {
  Emits.$on('showCollectDialog', () => {
    visible.value = true
  })
})

const clone = () => {
  visible.value = false
}

onBeforeUnmount(() => {
  Emits.$off('showCollectDialog')
})
const submit = () => {}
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
