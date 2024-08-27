<template>
  <div class="data-count overflow-hidden">
    <div class="chart" id="chart"></div>
  </div>
</template>

<script setup lang="ts">
import { useAppStore } from '@/store'
import Bus from '@/utils/eventbus'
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
  chart.value = markRaw(echarts.init(document.getElementById('chart')))
  setOptions()

  onEvent()

  window.addEventListener('resize', () => {
    chart.value?.resize()
  })
})

const onEvent = () => {
  chart.value.on('click', function (param: any) {
    Bus.$emit('changeSatellited', param.data)
  })
}

const setOptions = () => {
  const option = {
    title: {
      text: 'AIS日接收数据统计',
      subtext: '2024-01-01',
      left: '0%',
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
    legend: {
      icon: 'circle',
      right: '2%',
      textStyle: {
        color: '#fff',
      },
    },
    tooltip: {
      trigger: 'item',
      axisPointer: {
        type: 'shadow',
      },
    },
    xAxis: {
      type: 'category',
      data: ['2024-08-17', '2024-08-18', '2024-08-19', '2024-08-20'],
    },
    yAxis: {
      type: 'value',
      splitLine: {
        show: false,
      },
      axisLabel: {
        color: '#fff',
      },
    },
    grid: {
      top: '30%',
      left: '0.5%',
      right: '0%',
      bottom: '2%',
      containLabel: true,
    },
    series: [
      {
        name: '卫星X',
        data: [
          {
            name: 'SAT1',
            value: 530274,
            satellitedId: '1',
          },
          {
            name: 'SAT1',
            value: 471413,
          },
          {
            name: 'SAT1',
            value: 460538,
          },
          {
            name: 'SAT1',
            value: 135201,
          },
        ],
        type: 'bar',
        stack: 'total',
        barWidth: 40,
        itemStyle: {
          borderRadius: [20, 20, 20, 20],
        },
      },
      {
        name: 'Mail Ad',
        type: 'bar',
        stack: 'total',
        barWidth: 40,
        itemStyle: {
          borderRadius: [20, 20, 20, 20],
        },
        data: [
          {
            name: 'SAT2',
            value: 610241,
            satellitedId: '2',
          },
          {
            name: 'SAT2',
            value: 762244,
          },
          {
            name: 'SAT2',
            value: 725111,
          },
          {
            name: 'SAT2',
            value: 93103,
          },
        ],
      },
    ],
  }
  chart.value.setOption(option)
}
</script>

<style scoped lang="scss">
.data-count {
  height: 53vh;
  padding: 12px;
  border: 1px solid $borderColor;
  border-radius: $tabRadius;

  .chart {
    width: 100%;
    height: 100%;
  }
}
</style>
