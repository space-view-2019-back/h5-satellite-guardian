<template>
  <div class="search-query flex items-center p-3">
    <FormItem label="星座卫星" class="mr-11">
      <FormTreeSelect
        :options="app.satelliteGroupCascader"
        @change="setSatelliteId"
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
          dateFormat="yy-mm-dd"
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
