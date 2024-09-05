<template>
  <div>
    <Dialog
      v-model:visible="visible"
      :closable="false"
      :style="{
        width: '296px',
        border: 'none',
      }"
      :pt="dialogPtOptions"
    >
      <template #header>
        <div class="flex w-full flex-col">
          <div class="flex h-8 items-center">
            <div
              class="ml-4 flex h-7 w-7 items-center justify-center rounded-lg bg-[#2A2A2A]"
            >
              <svg-icon size="16px" icon-class="map" />
            </div>
            <div class="ml-4 flex-1">
              <div class="text-sm">地图切换</div>
              <div class="text-[#727272]">Map switching</div>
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
        <div class="flex flex-col gap-4">
          <div
            v-for="item in categories"
            :key="item.key"
            class="flex items-center"
          >
            <RadioButton
              @change="changeMap"
              v-model="selectedCategory"
              :inputId="item.key"
              :value="item.key"
              :disabled="item.disabled"
            />
            <label class="ml-5 text-[#c7c5c5]" :for="item.key">
              {{ item.name }}
            </label>
          </div>
        </div>
      </template>
    </Dialog>
  </div>
</template>

<script lang="ts" setup>
import SvgIcon from '@/components/SvgIcon/index.vue'
import { BaseMapEnum } from '@/enums/BaseMapEnum'
import EventBus from '@/utils/eventbus'
import MapUtil from '@/utils/mapUtil'

const dialogPtOptions = {
  mask: {
    class: 'map-select-dialog-mask', // 给 p-dialog-mask 添加自定义类
  },
}

const visible = ref(false)
const emit = defineEmits(['mapSelectDialogClose'])
onMounted(() => {
  EventBus.$on('handleMapSelect', (val: boolean) => {
    visible.value = val
  })
})

onBeforeUnmount(() => {
  EventBus.$off('handleMapSelect')
})

const selectedCategory = ref<BaseMapEnum>(BaseMapEnum.VectorWithLabel)
const categories = ref([
  { name: '矢量地图（有标注）', key: BaseMapEnum.VectorWithLabel },
  { name: '矢量地图（无标注）', key: BaseMapEnum.Vector, disabled: true },
  { name: '卫星地图（有标注）', key: BaseMapEnum.SatelliteWithLabel },
  { name: '卫星地图（无标注）', key: BaseMapEnum.Satellite },
])

const closeDialog = () => {
  visible.value = false
  EventBus.$emit('closeAll')
}

const changeMap = () => {
  console.log(selectedCategory.value)
  MapUtil.instance().changeBaseMap(selectedCategory.value)

  setTimeout(() => {
    closeDialog()
  }, 200)
}
</script>
<style lang="scss">
.map-select-dialog-mask {
  align-items: flex-start !important;
  justify-content: flex-end !important;

  .p-dialog {
    position: relative;
    top: 16px;
    right: 76px;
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
      padding-left: 16px !important;
      background-color: transparent !important;
    }
  }
}
</style>
<style lang="scss" scoped>
:deep(.p-radiobutton) {
  transform: scale(0.6);

  .p-radiobutton-box {
    background-color: #1a1a1a;
    border-color: #fff;
  }

  &.p-radiobutton-checked {
    .p-radiobutton-box {
      position: relative;
      background-color: #1a1a1a;
      border-color: rgba($color: #a9dfd8, $alpha: 50%);

      &::before {
        position: absolute;
        top: 50%;
        left: 50%;
        z-index: 1;
        width: 10px;
        height: 10px;
        content: '';
        background-color: #a9dfd8;
        border-radius: 50%;
        transform: translate(-50%, -50%);
      }
    }

    &:not(.p-disabled):has(.p-radiobutton-input:hover) .p-radiobutton-box {
      background: #1a1a1a !important;
      border-color: #fff !important;
    }
  }
}
</style>
