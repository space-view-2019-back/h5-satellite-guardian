<template>
  <div>
    <Dialog
      v-model:visible="visible"
      modal
      :style="{ width: 'auto' }"
      contentClass="data-info-body"
    >
      <template #header>
        <div class="data-info-header">
          <div class="title flex items-center">
            <div class="label mr-1 text-sm font-medium">
              {{ rowData.sateName }}
            </div>
            <div class="date text-xs">
              {{ dataInfo.startTime }} - {{ dataInfo.endTime }}
            </div>
          </div>
          <div class="sub-text mt-0.5 text-xs">
            {{ rowData.fileName }}
          </div>
        </div>
      </template>
      <div class="body">
        <div class="data-info" id="data-info"></div>
      </div>
    </Dialog>
  </div>
</template>

<script setup lang="ts">
import { aisParseDetail } from '@/api/sat-ais-monitor/index'
import { chartLoading, chartOptions } from '@/config/index'
import Bus from '@/utils/eventbus'
import * as echarts from 'echarts'

const visible = ref(false)
const rowData = ref({
  id: '',
  sateName: '',
  fileName: '',
})
onMounted(() => {
  // 接受查询参数
  Bus.$on('openDataInfo', (query: any) => {
    visible.value = true
    rowData.value = query
    getAisParseDetail()
  })
})
const option = {
  color: [...chartOptions.color].reverse(),
  grid: {
    top: '30%',
    left: '0.5%',
    right: '3%',
    bottom: '2%',
    containLabel: true,
  },
  title: {
    text: '',
    subtext: ' ',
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
  legend: {
    top: '10%',
    right: '0',
    itemGap: 30,
    width: 600,
    orient: 'vertical',
    icon: 'circle',
    // orient: 'horizontal',
    textStyle: {
      color: '#fff',
      fontSize: 12,
      rich: {
        a: {
          width: 50,
          height: 20,
          backgroundColor: 'transparent', // 一定要设置，不然不生效
          padding: [0, 20, 0, 0],
        },
      },
    },
    formatter: (params: any) => {
      return `{a|${params}}`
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
      if (!param.data) {
        return ''
      }
      let currentTab = `
          <div  class="text-right"> 
            <b>${param.marker} ${param.data.name.split(' ')[0]} :</b>
          </div>    
          <div class="flex-1 text-right">
            <b>${param.data.value}</b> 
          </div>`

      return `<div style="min-width: 200px; backdrop-filter: blur(10px);padding: 10px" class="text-white"> 
        <div class="flex">${currentTab}</div>
      </div>`
    },
  },
  series: [
    {
      name: 'Radius Mode',
      type: 'pie',
      radius: [20, 140],
      // padAngle: 3, 间隔角度
      center: ['19%', '50%'],
      roseType: 'radius',
      itemStyle: {
        borderRadius: 0,
      },
      label: {
        show: false,
      },
      emphasis: {
        label: {
          show: false,
        },
      },
      data: [],
    },
  ],
}

const chart = ref()
const getDom = (type: string = '') => {
  if (!chart.value) {
    return setTimeout(() => {
      if (document.getElementById('data-info')) {
        chart.value = markRaw(
          echarts.init(document.getElementById('data-info'))
        )
        if (type == 'init') {
          getAisParseDetail()
        }
      }
      getDom()
    }, 100)
  }
}
const initChart = () => {
  chart.value.setOption(option)
  chart.value.hideLoading()
  // 设置标题背景色
  document
    .querySelector('.data-info-header')
    // @ts-ignore
    ?.parentNode?.classList?.add('data-info-body')
}

const dataInfo = ref({
  aisTotal: '',
  endTime: '',
  startTime: '',
})
const getAisParseDetail = async () => {
  if (!rowData.value.id) {
    return
  }
  if (!chart.value) {
    return getDom('init')
  }
  chart.value.showLoading(chartLoading)
  const result = await aisParseDetail(rowData.value.id)
  let total = 0
  // @ts-ignore
  option.series[0].data = Object.keys(result.info.msgTotalMap).map(
    (key, index) => {
      const value = parseInt(result.info.msgTotalMap[key])
      total += value
      return {
        value,
        name: `消息${key} (${value})`,
      }
    }
  )
  rowData.value.fileName += ` - 总数: ${total}`

  dataInfo.value = {
    aisTotal: result.info.aisTotal,
    endTime: result.info.endTime,
    startTime: result.info.startTime,
  }
  initChart()
}

watch([() => visible.value], () => {
  if (!visible.value) {
    chart.value.clear()
    chart.value.dispose()
    chart.value = null
  }
})

onBeforeUnmount(() => {
  Bus.$off('openDataInfo')
})
</script>

<style scoped lang="scss">
#data-info {
  width: 900px;
  height: 400px;
}
</style>

<style lang="scss">
.data-info-header {
  padding-left: 6px;

  .title {
    .label {
      letter-spacing: 0.5px;
    }

    .date {
      line-height: 16px;
      color: #b8c0cc;
    }
  }

  .sub-text {
    color: #b8c0cc;
  }
}

.data-info-body {
  background-color: #232227 !important;
}
</style>
