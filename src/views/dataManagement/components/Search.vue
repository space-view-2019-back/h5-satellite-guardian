<template>
  <div class="search-query flex items-center">
    <FormItem label="星座卫星" class="mr-8" offset="8">
      <FormTreeSelect
        :options="app.aisSatelliteGroupCascader"
        @change="setSatelliteId"
        className=""
      />
    </FormItem>

    <FormItem label="查询时间" class="mr-8" offset="8">
      <div class="flex">
        <LabelSwitch v-model="form.timeType" />
        <div class="relative ml-2">
          <svg-icon class="clock absolute" icon-class="clock" size="16px" />
          <DatePicker
            v-model="form.time"
            ref="pickRef"
            selectionMode="range"
            :manualInput="false"
            style="width: 350px"
            hideOnRangeSelection
            color="#fff"
            dateFormat="yy-mm-dd"
            showClear
            showTime
          />
        </div>
      </div>
    </FormItem>

    <FormItem label="文件来源" class="mr-8" offset="8">
      <Select
        v-model="form.sourceType"
        :options="sourceTypes"
        optionLabel="label"
        placeholder="请选择"
        class="w-full md:w-56"
        style="width: 160px"
        :showClear="Boolean(form.sourceType)"
        dropdownIcon="pi pi-sort-down-fill"
        overlayClass="y-data-select"
      >
        <template #option="data">
          <div class="flex w-full items-center justify-between">
            <span>{{ data.option.label }}</span>
            <span class="ml-2" v-show="data.selected">
              <svg-icon
                class="check"
                icon-class="check"
                size="16px"
                color="#a9dfd8"
              />
            </span>
          </div>
        </template>
      </Select>
    </FormItem>
    <FormItem label="推送渠道" class="mr-8" offset="8">
      <Select
        v-model="form.pushChannel"
        :options="pushChannels"
        optionLabel="label"
        placeholder="请选择"
        class="w-full md:w-56"
        style="width: 160px"
        :showClear="Boolean(form.pushChannel)"
        dropdownIcon="pi pi-sort-down-fill"
        overlayClass="y-data-select"
      >
        <template #option="data">
          <div class="flex w-full items-center justify-between">
            <span>{{ data.option.label }}</span>
            <span class="ml-2" v-show="data.selected">
              <svg-icon
                class="check"
                icon-class="check"
                size="16px"
                color="#a9dfd8"
              />
            </span>
          </div>
        </template>
      </Select>
    </FormItem>

    <FormItem label="推送状态 " class="mr-8" offset="8">
      <Select
        v-model="form.pushStatus"
        :options="statusTypes"
        optionLabel="label"
        placeholder="请选择"
        class="w-full md:w-56"
        style="width: 160px"
        :showClear="Boolean(form.pushStatus)"
        dropdownIcon="pi pi-sort-down-fill"
        overlayClass="y-data-select"
      >
        <template #option="data">
          <div class="flex w-full items-center justify-between">
            <span>{{ data.option.label }}</span>
            <span class="ml-2" v-show="data.selected">
              <svg-icon
                class="check"
                icon-class="check"
                size="16px"
                color="#a9dfd8"
              />
            </span>
          </div>
        </template>
      </Select>
    </FormItem>
  </div>
</template>

<script setup lang="ts">
import { aisFileListApi } from '@/api/sat-ais-monitor/index'
import FormItem from '@/components/Form/FormItem.vue'
import FormTreeSelect from '@/components/Form/FormTreeSelect.vue'
import LabelSwitch from '@/components/Form/LabelSwitch.vue'
import { useAppStore } from '@/store'
import { format, plusDay } from '@/utils/dateUtils'
import Bus from '@/utils/eventbus'

import { pushChannels, sourceTypes, statusTypes } from '../config/index'

const app = useAppStore()

const form = ref({
  satelliteId: '',
  time: [],
  cycle: { label: '小时', code: '1' },
  timeType: false,
  fileName: '',
  sourceType: '',
  pushChannel: '',
  pushStatus: '',
})

let timer: any
watch(
  [() => form.value],
  () => {
    clearTimeout(timer)
    timer = setTimeout(() => {
      if (form.value.time[1] && form.value.cycle) {
        const start = format(form.value.time[0], 'yyyy-MM-dd HH:mm:ss')
        const end = format(form.value.time[1], 'yyyy-MM-dd HH:mm:ss')
        Bus.$emit('search-query', { ...form.value, start, end })
      }
    }, 300)
  },
  { deep: true }
)

const pickRef = ref()
// watch([() => form.value.time], () => {
//   setTimeValue()
// })
// const setTimeValue = () => {
//   setTimeout(() => {
//     const input = pickRef.value.input as HTMLElement
//     const value = input.getAttribute('value') + ''
//     // @ts-ignore
//     input.value = value.split(' - ').join(' 至 ')
//   }, 150)
// }

onMounted(() => {
  const date = plusDay(Date.now(), -7)
  // @ts-ignore
  form.value.time = [date, new Date()]
})

const setSatelliteId = (node: any) => {
  form.value.satelliteId = node
}
</script>

<style scoped lang="scss">
.search-query {
  padding-top: 0;
  padding-bottom: 8px;
  border-radius: $tabRadius;

  .p-cascadeselect,
  .p-select {
    height: 28px;
    border-radius: $tabRadius;
  }

  :deep(.p-select-clear-icon) {
    top: 58%;
    right: 2rem;
    width: 10px !important;
    height: 10px !important;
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
    left: 0.5rem;
    transform: translateY(-50%);
  }

  :deep(.p-inputtext) {
    height: 28px;
    font-size: 12px;
    text-align: center;
    border-radius: $tabRadius;
  }

  :deep(.p-treeselect) {
    width: 160px !important;
  }

  .cart-button {
    padding: 2px 8px;

    i {
      display: inline-block;
      width: 8px;
      height: 8px;
      margin-right: 12px;
      background-color: var(--PrimaryColor);
      border-radius: 50%;
    }

    span {
      margin-left: 4px;
    }
  }
}
</style>
