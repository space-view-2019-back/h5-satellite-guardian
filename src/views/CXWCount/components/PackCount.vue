<template>
  <div class="pack-count" id="pack"></div>
</template>

<script setup lang="ts">
import { cxwTotalDtlApi } from '@/api/sat-ais-monitor/index'
import { useAppStore } from '@/store'
import { addHours, format } from '@/utils/dateUtils'
import Bus from '@/utils/eventbus'
import * as echarts from 'echarts'

import { chartLoading } from '../config/index'
import { chartOptions } from '../config/index'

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
const search = ref()
onMounted(() => {
  chart.value = markRaw(echarts.init(document.getElementById('pack')))
  initChart()

  window.addEventListener('resize', () => {
    chart.value?.resize()
  })

  // 接受查询参数
  Bus.$on('search-query', (query: any) => {
    search.value = query
    chart.value.clear()
  })

  /**
   * 监听当前选择的卫星
   */
  Bus.$on('changeSatellited', (data: any) => {
    /**
     * 计算开始 & 结束时间
     */
    if (search.value.cycle.code === '1') {
      const time = search.value.start.split(' ')[0] + ' 00:00:00'
      const startTime = addHours(new Date(time), data.dataIndex) as Date
      const endTime = addHours(new Date(time), data.dataIndex + 1) as Date
      data.startTime = format(startTime, 'yyyy-MM-dd HH:mm:ss')
      data.endTime = format(endTime, 'yyyy-MM-dd HH:mm:ss')
    }

    if (search.value.cycle.code === '2') {
      const time = search.value.start.split(' ')[0] + ' 00:00:00'
      const startTime = addHours(new Date(time), data.dataIndex * 24) as Date
      const endTime = addHours(new Date(time), data.dataIndex * 24 + 24) as Date
      data.startTime = format(startTime, 'yyyy-MM-dd HH:mm:ss')
      data.endTime = format(endTime, 'yyyy-MM-dd HH:mm:ss')
    }

    if (search.value.cycle.code === '3') {
      const time = search.value.start.split(' ')[0] + ' 00:00:00'
      const yHour = 24 * 30
      const startTime = addHours(new Date(time), data.dataIndex * yHour) as Date
      const endTime = addHours(
        new Date(time),
        data.dataIndex * yHour + yHour
      ) as Date
      data.startTime = format(startTime, 'yyyy-MM-dd HH:mm:ss')
      data.endTime = format(endTime, 'yyyy-MM-dd HH:mm:ss')
    }
    // ------------------------------------------------------------------------

    option.title.text = data.name
    gteCalcTotal(data)
    initChart()
  })
})

const gteCalcTotal = async (data: any) => {
  option.title.text = data.name.replace(`-${data.date}`, '')
  option.title.subtext = data.date
  chart.value.showLoading(chartLoading)
  chart.value.clear()
  const res = await cxwTotalDtlApi({
    startTime: data.startTime,
    endTime: data.endTime,
  })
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
    initChart()
  }
  chart.value.hideLoading()
}

const option = {
  ...chartOptions,
  tooltip: {
    trigger: 'item',
    axisPointer: {
      type: 'shadow',
    },
    padding: 0,
    borderColor: 'rgba(000,000,000,0.3)',
    backgroundColor: 'rgba(000,000,000,0.3)',
    formatter: (param: any) => {
      console.log(param, '---')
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
          <div class="flex-1 text-right" >${total}</div> 
        </div>
      </div>`
    },
  },
  series: [],
}
const initChart = () => {
  chart.value.setOption(option)
}
</script>

<style scoped lang="scss">
.pack-count {
  height: calc(50% - 4px);
  padding: 12px;
  border: 1px solid $borderColor;
  border-radius: $tabRadius;
}
</style>
