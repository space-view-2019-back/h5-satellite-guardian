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
  resizeChart()
})

let timer: any
const resizeChart = () => {
  clearTimeout(timer)
  timer = setTimeout(() => {
    chart.value?.resize()
  }, 100)
}

const chart = ref()
const search = ref()
onMounted(() => {
  chart.value = markRaw(echarts.init(document.getElementById('pack')))
  initChart()

  window.addEventListener('resize', () => {
    resizeChart()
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
    if (!data.name) {
      return
    }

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
  })

  // 监听Legend的点击事件
  handleLegendSelectChange()
})

onBeforeUnmount(() => {
  chart.value.dispose()
  Bus.$off('search-query')
  Bus.$off('changeSatellited')
})

const gteCalcTotal = async (data: any) => {
  option.title.text =
    'AIS类型数量统计 - ' + data.name.replace(`-${data.date}`, '')
  option.title.subtext = data.date
  chart.value.showLoading(chartLoading)
  const res = await cxwTotalDtlApi({
    // @ts-ignore
    startTime: data.startTime,
    endTime: data.endTime,
  })
  if (res.status) {
    // 计算总数
    const cuntList: number[] = []
    // @ts-ignore
    option.xAxis.data = res.info.labelList
    // @ts-ignore
    option.series = res.info.detailList.map((i: any, index) => {
      const end = res.info.detailList.length - 1
      let borderRadius: any = [0]
      if (index == end) {
        borderRadius = [14, 14, 0, 0]
      }
      const isSelect = Boolean(Object.keys(LegendSelected.value).length)
      return {
        name: i.keyName,
        data: i.receiveInfoVoList.map((j: any, _i: number) => {
          if ((isSelect && LegendSelected.value[i.keyName]) || !isSelect) {
            if (cuntList[_i]) {
              cuntList[_i] += j.value
            } else {
              cuntList[_i] = j.value
            }
          }

          return {
            name: j.name,
            value: j.value,
            satellitedId: i.keyId,
          }
        }),
        type: 'bar',
        stack: 'total',
        barMaxWidth: 14,
        barMinWidth: 14,
        itemStyle: {
          borderRadius: borderRadius,
        },
      }
    })

    //追加一个series对象
    // @ts-ignore
    option.series.push({
      name: '',
      type: 'bar',
      stack: '', //注意与前面的stack属性不同！！！！
      data: cuntList, //为前面对应数据的总和
      z: -1,
      barMaxWidth: 1,
      barMinWidth: 1,
      itemStyle: {
        color: 'transparent',
      },
      label: {
        normal: {
          show: true,
          position: 'top',
          color: '#fff',
        },
      },
      barGap: '-70%', //与堆叠柱条重合
    })
    if (res.info.labelList.length > 20) {
      // @ts-ignore
      option.dataZoom = [
        {
          type: 'slider',
          xAxisIndex: 0,
          height: 20,
          filterMode: 'none',
          bottom: '5%',
        },
        {
          type: 'inside',
          xAxisIndex: 0,
          height: 20,
          filterMode: 'none',
          bottom: '5%',
        },
      ]
      option.grid.bottom = '13%'
    } else {
      // @ts-ignore
      delete option.dataZoom
    }

    initChart()
  }
  chart.value.hideLoading()
}

const option = {
  ...chartOptions,
  title: {
    text: '',
    subtext: '',
    top: '1%',
    left: -2,
    textStyle: {
      color: '#ffffff',
      fontSize: 12,
    },
    subtextStyle: {
      color: '#b8c0cc',
      fontSize: 12,
    },
  },
  legend: {
    top: 10,
    type: 'scroll',
    orient: 'horizontal',
    right: '0',
    width: '60%',
    icon: 'circle',
    shadowBlur: 0, // 移除阴影效果
    backgroundColor: 'transparent',
    pageIconColor: '#aaaaaa',
    pageIconInactiveColor: '#2f4554',
    scrollDataIndex: 0,
    itemStyle: {
      shadowBlur: 0,
      shadowOffsetY: 0,
    },
    textStyle: {
      color: '#e7eff9',
    },
  },
  tooltip: {
    trigger: 'item',
    confine: true,
    axisPointer: {
      type: 'shadow',
    },
    padding: 0,
    borderColor: 'rgba(000,000,000,0.3)',
    backgroundColor: 'rgba(000,000,000,0.3)',
    formatter: (param: any) => {
      const isSelect = Boolean(Object.keys(LegendSelected.value).length)
      // 当前选中的tab
      let currentTab = `
          <div  class="text-right"> 
            <b>${param.marker} ${param.seriesName} :</b>
          </div>    
          <div class="flex-1 text-right">
            <b>${param.data.value}</b> 
          </div>`
      if (!param.seriesName) {
        currentTab = ''
      }
      // 其他tab
      const tab = option.series
        .map((i: any) => {
          if (!i.name) {
            return ''
          }
          if (i.name === param.seriesName) {
            return ','
          }
          if (isSelect) {
            if (!LegendSelected.value[i.name]) {
              return ''
            }
          }
          return `<div class="flex" > 
                    <div style="padding-left: 19px; color: #b8c0cc" class="text-right">${i.name} :</div>
                    <div style="color: #b8c0cc" class="text-right flex-1">${i.data[param.dataIndex].value}</div>
                  </div>`
        })
        .toString()
        .replaceAll(',', '')

      // 总数
      const total = option.series.reduce((sum, currentItem) => {
        if (isSelect) {
          // @ts-ignore
          if (!LegendSelected.value[currentItem.name]) {
            return sum
          }
        }
        // @ts-ignore
        if (currentItem.data[param.dataIndex].value) {
          // @ts-ignore
          return sum + currentItem.data[param.dataIndex].value
        } else {
          return sum
        }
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
  grid: {
    top: '30%',
    left: '0',
    right: '1%',
    bottom: '1%',
    containLabel: true,
  },
  series: [],
}
const initChart = () => {
  chart.value?.clear()
  nextTick(() => {
    option.legend.scrollDataIndex = scrollDataIndex.value
    chart.value.setOption(option)
    chart.value?.resize()
  })
}

interface LegendSelectedType {
  [key: string]: boolean
}
const LegendSelected = ref<LegendSelectedType>({})
const scrollDataIndex = ref<number>(0)
const handleLegendSelectChange = () => {
  chart.value.on('legendselectchanged', function (params: any) {
    LegendSelected.value = params.selected
    // @ts-ignore
    option.legend.selected = params.selected

    // 重新设置总数
    const cuntList: number[] = []
    option.xAxis.data.forEach((xName, i) => {
      option.series.forEach((j: any) => {
        if (LegendSelected.value[j.name]) {
          if (cuntList[i]) {
            cuntList[i] += j.data[i].value
          } else {
            cuntList[i] = j.data[i].value
          }
        }
      })
    })
    // @ts-ignore
    const cuntIndex = option.series.findIndex((i) => !i.name)
    if (cuntIndex > -1) {
      // @ts-ignore
      option.series[cuntIndex].data = cuntList
    }
    initChart()
  })

  // 监听 page 事件
  chart.value.on('legendscroll', function (params: any) {
    scrollDataIndex.value = params.scrollDataIndex
  })
}
</script>

<style scoped lang="scss">
.pack-count {
  height: calc(50% - 4px);
  padding: 12px;
  background-color: #29282d;
  border: 1px solid $borderColor;
  border-radius: $tabRadius;
}
</style>
