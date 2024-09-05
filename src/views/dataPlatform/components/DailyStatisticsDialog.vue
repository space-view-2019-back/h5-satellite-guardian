<template>
  <div>
    <Dialog
      v-model:visible="visible"
      :modal="false"
      :closable="false"
      :style="{ width: '323px', border: 'none' }"
      :pt="dialogPtOptions"
    >
      <template #header>
        <div class="flex w-full flex-col">
          <div class="flex h-8 items-center">
            <div
              class="ml-4 flex h-7 w-7 items-center justify-center rounded-lg bg-[#2A2A2A]"
            >
              <svg-icon size="16px" icon-class="dataset" />
            </div>
            <div class="ml-4 flex-1">
              <div class="text-sm">每日统计</div>
              <div class="text-[#727272]">Daily statistics</div>
            </div>
            <Button
              size="small"
              severity="secondary"
              icon="pi pi-times"
              text
              rounded
              @click="closeDialog"
            />
          </div>
          <div class="mt-2 flex w-full items-start">
            <div class="h-0.5 w-12 bg-[#C7C5C5]"></div>
            <div class="h-px w-auto flex-1 bg-[#5d5d5d]"></div>
            <div class="ml-0.5 h-px w-3 bg-[#60F1EC]"></div>
          </div>
        </div>
      </template>
      <template #default>
        <div class="flex flex-col gap-3 rounded-xl bg-[#262626] px-4 py-3">
          <div class="flex h-8 items-center justify-between">
            <span class="w-20">选择卫星</span>
            <Select
              v-model="selectedCity"
              :options="cities"
              optionLabel="name"
              placeholder="请选择卫星"
              class="ml-1 flex-1"
            />
          </div>
          <div class="flex h-8 items-center justify-between">
            <span class="w-20">统计时间(天)</span>
            <InputNumber
              class="ml-1 h-7 flex-1"
              v-model="value2"
              :useGrouping="false"
              fluid
            />
          </div>
          <div class="flex h-8 items-center justify-between">
            <Button class="second" label="前一天" />
            <Button class="second" label="后一天" />
            <Button class="primary" label="查询" />
          </div>
        </div>
      </template>
    </Dialog>
  </div>
</template>

<script lang="ts" setup>
import SvgIcon from '@/components/SvgIcon/index.vue'
import EventBus from '@/utils/eventbus'

const dialogPtOptions = {
  mask: {
    class: 'daily-statistics-dialog-mask', // 给 p-dialog-mask 添加自定义类
  },
}
const visible = ref(false)

const selectedCity = ref()
const cities = ref([
  { name: 'New York', code: 'NY' },
  { name: 'Rome', code: 'RM' },
  { name: 'London', code: 'LDN' },
  { name: 'Istanbul', code: 'IST' },
  { name: 'Paris', code: 'PRS' },
])
const closeDialog = () => {
  visible.value = false
  EventBus.$emit('closeAll')
}

const value2 = ref(10)

onMounted(() => {
  EventBus.$on('handleDataset', (val: boolean) => {
    visible.value = val
  })
})

onBeforeUnmount(() => {
  EventBus.$off('handleDataset')
})
</script>
<style lang="scss">
.daily-statistics-dialog-mask {
  align-items: flex-start !important;
  justify-content: flex-end !important;

  .p-dialog {
    position: relative;
    top: 16px;
    right: 76px;
    max-height: calc(100vh - 32px);
    padding: 16px 8px !important;
    background-color: #1a1a1a !important;

    .p-dialog-header {
      padding: 0;
      margin-bottom: 16px;
      cursor: move;
      background-color: transparent !important;
    }

    .p-dialog-content {
      padding: 0 !important;
      background-color: transparent !important;

      .p-panel {
        background-color: #262626;
        border: none;

        .p-panel-header {
          .p-panel-header-actions {
            .p-button {
              background: transparent !important;

              i {
                font-size: 12px;
                color: #4a4a4a;
              }
            }
          }
        }
      }
    }
  }
}
</style>
<style lang="scss" scoped>
:deep(.p-button) {
  padding: 4px 13px;
  border-color: transparent !important;
  border-radius: 4px;

  &.second {
    color: #888686;
    background-color: #3a3a3a !important;

    &:hover {
      color: #fff;
      background-color: #4a4a4a !important;
      border-color: #fff !important;
    }
  }

  &.primary {
    color: #888686;
    background-color: #262626 !important;
    border: 1px solid #888686 !important;
    border-radius: 6px;

    &:hover {
      color: #fff;
      background-color: #363636 !important;
      border-color: #fff !important;
    }
  }
}
</style>
