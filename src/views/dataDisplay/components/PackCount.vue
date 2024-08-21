<template>
  <div class="pack-count" id="pack"></div>
</template>

<script setup lang="ts">
import { useAppStore } from '@/store'
import Bus from '@/utils/eventbus'
import * as echarts from 'echarts'

import { useGetWidth } from '../../hooks/index'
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
  chart.value = markRaw(echarts.init(document.getElementById('pack')))
  setOptions()

  window.addEventListener('resize', () => {
    chart.value?.resize()
  })

  /**
   * 监听当前选择的卫星
   */
  Bus.$on('changeSatellited', (data: any) => {
    console.log(data, 'data')
    option.title.text = data.name
    setOptions()
  })
})

const option = {
  title: {
    text: '同名数量统计',
    subtext: '纯属虚构',
    top: '3%',
    left: '1%',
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
    textStyle: {
      color: '#fff',
      fontSize: 12,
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
    data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun', 'Sat', 'Sun'],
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
    left: '2%',
    right: '0%',
    bottom: '2%',
    containLabel: true,
  },
  series: [
    {
      name: 'Mail',
      data: [150, 150, 150, 150, 150, 80, 70, 110, 130],
      type: 'bar',
      stack: 'total',
      barWidth: 20,
      itemStyle: {
        borderRadius: [20, 20, 20, 20],
      },
    },
    {
      name: 'Mail Ad',
      type: 'bar',
      stack: 'total',
      barWidth: 20,
      itemStyle: {
        borderRadius: [20, 20, 20, 20],
      },
      data: [120, 132, 101, 134, 90, 230, 210],
    },
  ],
}
const setOptions = () => {
  chart.value.setOption(option)
}
</script>

<style scoped lang="scss">
.pack-count {
  height: 36.8vh;
  border: 1px solid $borderColor;
  border-radius: $tabRadius;
}
</style>
