<template>
  <div class="search-query flex items-center p-3">
    <FormItem label="星座卫星" class="mr-11">
      <CascadeSelect
        v-model="form.satelliteId"
        :options="app.satelliteGroupCascader"
        optionLabel="label"
        optionGroupLabel="label"
        :optionGroupChildren="['children']"
        style="width: 160px"
        placeholder="请选择卫星"
      />
    </FormItem>

    <FormItem label="查询时间" class="mr-11">
      <div class="relative">
        <svg-icon class="clock absolute" icon-class="clock" size="16px" />
        <DatePicker
          v-model="form.time"
          selectionMode="range"
          :manualInput="false"
          style="width: 300px"
          hideOnRangeSelection
          color="#fff"
        />
      </div>
    </FormItem>

    <FormItem label="统计周期">
      <Select
        v-model="form.cycle"
        :options="cycles"
        optionLabel="label"
        placeholder="请选择"
        class="w-full md:w-56"
        style="width: 160px"
      />
    </FormItem>
  </div>
</template>

<script setup lang="ts">
import FormItem from '@/components/Form/FormItem.vue'
import SvgIcon from '@/components/SvgIcon/index.vue'
import { useAppStore } from '@/store'

const app = useAppStore()

const form = ref({
  satelliteId: '',
  time: [],
  cycle: '',
})

const cycles = ref([
  { label: '小时', code: '1' },
  { label: '周', code: '2' },
  { label: '月', code: '3' },
])
</script>

<style scoped lang="scss">
.search-query {
  border: 1px solid $borderColor;
  border-radius: $tabRadius;

  .p-cascadeselect,
  .p-select {
    height: 28px;
    border-radius: $tabRadius;
  }

  :deep(.p-cascadeselect-label) {
    height: 28px;
    padding: 0 !important;
    line-height: 26px;
    text-align: left;
    text-indent: 1rem;
  }

  .clock {
    top: 50%;
    left: 1rem;
    transform: translateY(-50%);
  }

  :deep(.p-inputtext) {
    height: 28px;
    font-size: 12px;
    text-align: center;
    border-radius: $tabRadius;
  }
}
</style>
