<template>
  <div class="data-count overflow-hidden">
    <div class="chart" id="chart"></div>
  </div>
</template>

<script setup lang="ts">
import { cxwTotalApi } from '@/api/sat-ais-monitor/index'
import { useAppStore } from '@/store'
import Bus from '@/utils/eventbus'
import * as echarts from 'echarts'

import { chartLoading } from '../config/index'
import { chartOptions } from '../config/index'

const app = useAppStore()

watch([() => app.sidebarWidth], () => {
  chart.value.resize()
})

const chart = ref()
onMounted(() => {
  // 接受查询参数
  Bus.$on('search-query', (query: any) => {
    gteCalcTotal(query)
  })
  chart.value = markRaw(echarts.init(document.getElementById('chart')))
  initChart()

  onEvent()

  window.addEventListener('resize', () => {
    chart.value?.resize()
  })
})

const gteCalcTotal = async (query: any) => {
  const _data = {
    startDate: query.start.split(' ')[0],
    endDate: query.end.split(' ')[0],
    satelliteIds: null,
    totalType: query.cycle.code,
  }
  if (query.satelliteId) {
    _data.satelliteIds = query.satelliteId.map((i: any) => i.key)
  }
  chart.value.showLoading(chartLoading)
  chart.value.clear()
  option.title.subtext = `${query.start} - ${query.end}`
  const res = await cxwTotalApi(_data)
  if (res.status) {
    option.xAxis.data = res.info.labelList
    // @ts-ignore
    option.series = res.info.detailList.map((i: any) => ({
      name: i.keyName,
      data: i.receiveInfoVoList.map((j: any, _i: number) => ({
        name: j.name,
        value: j.value,
        satellitedId: i.keyId,
      })),
      type: 'bar',
      stack: 'total',
      barMaxWidth: 40,
      itemStyle: {
        borderRadius: [20, 20, 20, 20],
      },
    }))
    if (res.info.detailList[0].receiveInfoVoList.length > 20) {
      // @ts-ignore
      option.dataZoom = [
        {
          type: 'slider',
          xAxisIndex: 0,
          filterMode: 'none',
        },
        {
          type: 'inside',
          xAxisIndex: 0,
          filterMode: 'none',
        },
      ]
    } else {
      // @ts-ignore
      delete option.dataZoom
    }
    initChart()
  }
  chart.value.hideLoading()
}

const onEvent = () => {
  chart.value.on('click', function (param: any) {
    console.log(param)

    Bus.$emit('changeSatellited', {
      ...param.data,
      dataIndex: param.dataIndex,
      date: option.xAxis.data[param.dataIndex],
    })
  })
}

const option = {
  ...chartOptions,
  title: {
    text: 'AIS数据接收统计',
    subtext: '',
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
  legend: {
    icon: 'circle',
    right: '3%',
    textStyle: {
      color: '#fff',
    },
  },
  tooltip: {
    trigger: 'item',
    axisPointer: {
      type: 'shadow',
    },
    padding: 0,
    borderColor: 'rgba(000,000,000,0.3)',
    backgroundColor: 'rgba(000,000,000,0.3)',
    formatter: (param: any) => {
      // 当前选中的tab
      const currentTab = `
          <div  class="text-right"> 
            <b>${param.marker} ${param.seriesName} :</b>
          </div>    
          <div class="flex-1 text-right">
            <b>${param.data.value}</b> 
          </div>`

      // 其他tab
      const tab = option.series
        .map((i: any) => {
          if (i.name === param.seriesName) {
            return ','
          }
          return `<div class="flex" > 
                    <div style="padding-left: 19px" class="text-right">${i.name} :</div>
                    <div class="text-right flex-1">${i.data[param.dataIndex].value}</div>
                  </div>`
        })
        .toString()
        .replaceAll(',', '')

      // 总数
      const total = option.series.reduce((sum, currentItem) => {
        // @ts-ignore
        return sum + currentItem.data[param.dataIndex].value
      }, 0)
      return `<div style="min-width: 200px; backdrop-filter: blur(10px);padding: 10px" class="text-white"> 
        <div class="flex">${currentTab}</div>
        <div> ${tab} </div>
        <br />
        <div class="flex items-center">
          <div style="padding-left: 19px" class="text-right"> 总数 :</div>
          <div class="flex-1 text-right">${total}</div> 
        </div>
      </div>`
    },
  },
  series: [],
}
const initChart = () => {
  chart.value.setOption(option)
}

onUnmounted(() => {
  chart.value.dispose()
  Bus.$off('search-query')
})
</script>

<style scoped lang="scss">
.data-count {
  height: calc(50% - 4px);
  padding: 12px;
  border: 1px solid $borderColor;
  border-radius: $tabRadius;

  .chart {
    width: 100%;
    height: 100%;
  }
}
</style>
