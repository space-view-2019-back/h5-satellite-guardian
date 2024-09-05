<template>
  <div class="search-query flex items-center p-3">
    <FormItem label="星座卫星" class="mr-8" offset="8">
      <FormTreeSelect
        :options="app.aisSatelliteGroupCascader"
        @change="setSatelliteId"
        width="160px"
        placeholder="请选择"
      />
    </FormItem>

    <FormItem label="查询时间" class="mr-8" offset="8">
      <div class="relative">
        <svg-icon class="clock absolute" icon-class="clock" size="16px" />
        <DatePicker
          v-model="form.time"
          selectionMode="range"
          :manualInput="false"
          style="width: 350px"
          hideOnRangeSelection
          color="#fff"
          dateFormat="yy-mm-dd"
        >
          <!-- <template #date="data">
            <div
              class="date"
              :class="{
                'end-time': getEndDay(data),
                'start-time': getStartDay(data),
              }"
            >
              <span class="date-text">{{ data.date.day }}</span>
              <span class="date-text-mask"></span>
            </div>
          </template> -->
        </DatePicker>
      </div>
    </FormItem>

    <FormItem label="统计周期" offset="8">
      <Select
        v-model="form.cycle"
        :options="cycles"
        optionLabel="label"
        placeholder="请选择"
        class="w-full md:w-56"
        style="width: 160px"
        overlayClass="y-data-select"
        dropdownIcon="pi pi-sort-down-fill"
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
import FormItem from '@/components/Form/FormItem.vue'
import FormTreeSelect from '@/components/Form/FormTreeSelect.vue'
import SvgIcon from '@/components/SvgIcon/index.vue'
import { useAppStore } from '@/store'
import { format, plusDay } from '@/utils/dateUtils'
import Bus from '@/utils/eventbus'

const app = useAppStore()

const form = ref({
  satelliteId: '',
  time: [],
  cycle: { label: '日', code: '1' },
})

const cycles = ref([
  { label: '日', code: '1' },
  { label: '周', code: '2' },
  { label: '月', code: '3' },
])

watch(
  [() => form.value],
  () => {
    nextTick(() => {
      if (form.value.time[1] && form.value.cycle) {
        const start = format(form.value.time[0], 'yyyy-MM-dd HH:mm:ss')
        const end = format(form.value.time[1], 'yyyy-MM-dd HH:mm:ss')
        Bus.$emit('search-query', { ...form.value, start, end })
      }
    })
  },
  { deep: true }
)

onMounted(() => {
  const date = plusDay(Date.now(), -7)
  // @ts-ignore
  form.value.time = [date, new Date()]
})

const setSatelliteId = (node: any) => {
  form.value.satelliteId = node
}

const getEndDay = (data: any): boolean => {
  if (form.value.time.length > 1) {
    const [n, y, r] = format(form.value.time[1], 'yyyy-MM-dd HH:mm:ss')
      .split(' ')[0]
      .split('-')
    const { year, month, day } = data.date
    // @ts-ignore
    if (year == n && month == y - 1 && day == r) {
      return true
    }
  }
  return false
}

const getStartDay = (data: any): boolean => {
  if (form.value.time.length > 1) {
    const [n, y, r] = format(form.value.time[0], 'yyyy-MM-dd HH:mm:ss')
      .split(' ')[0]
      .split('-')
    const { year, month, day } = data.date
    // @ts-ignore
    if (year == n && month == y - 1 && day == r) {
      return true
    }
  }
  return false
}
</script>

<style scoped lang="scss">
.search-query {
  height: 52px;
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
    left: 12px;
    transform: translateY(-50%);
  }

  :deep(.p-inputtext) {
    height: 28px;
    font-size: 12px;
    text-align: center;
    border-radius: $tabRadius;
  }

  :deep(.pi-sort-down-fill) {
    font-size: 10px;
    color: #dcddde;
  }
}
</style>
