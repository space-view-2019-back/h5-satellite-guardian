<template>
  <div class="param-count" id="param"></div>
</template>

<script setup lang="ts">
import { useAppStore } from '@/store'
import * as echarts from 'echarts'

import { ChartColor } from '../config/index'

type PropsType = {
  width: number
}
const props = withDefaults(defineProps<PropsType>(), {
  width: 0,
})

const app = useAppStore()

watch([() => app.sidebarWidth], () => {
  chart.value.resize()
})

const chart = ref()

onMounted(() => {
  chart.value = markRaw(echarts.init(document.getElementById('param')))
  setOptions()

  window.addEventListener('resize', () => {
    chart.value?.resize()
  })
})

const setOptions = () => {
  const option = {
    title: {
      text: '同名数量统计',
      subtext: '纯属虚构',
      top: '3%',
      left: '5%',
      textStyle: {
        color: '#ffffff',
        fontSize: 14,
      },
      subtextStyle: {
        color: '#b8c0cc',
        fontSize: 12,
      },
    },
    color: ChartColor,
    tooltip: {
      trigger: 'item',
    },
    legend: {
      left: 'center',
      top: 'bottom',
      data: [
        'rose1',
        'rose2',
        'rose3',
        'rose4',
        'rose5',
        'rose6',
        'rose7',
        'rose8',
      ],
    },
    series: [
      {
        name: 'Radius Mode',
        type: 'pie',
        radius: [20, 120],
        center: ['20%', '63%'],
        roseType: 'radius',
        itemStyle: {
          borderRadius: 5,
        },
        label: {
          show: false,
        },
        emphasis: {
          label: {
            show: false,
          },
        },
        data: [
          { value: 40, name: 'rose 1' },
          { value: 33, name: 'rose 2' },
          { value: 28, name: 'rose 3' },
          { value: 22, name: 'rose 4' },
          { value: 20, name: 'rose 5' },
          { value: 15, name: 'rose 6' },
          { value: 12, name: 'rose 7' },
        ],
      },
    ],
  }
  chart.value.setOption(option)
}
</script>

<style scoped lang="scss">
.param-count {
  height: 36.8vh;
  border: 1px solid $borderColor;
  border-radius: $tabRadius;
}
</style>
