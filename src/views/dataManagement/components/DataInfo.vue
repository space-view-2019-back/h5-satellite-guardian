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
            <div class="label mr-1 text-sm font-medium">海南星座02星</div>
            <div class="date text-xs">2024年5月14日</div>
          </div>
          <div class="sub-text text-xs">
            YT0101_21551822_SC_20210909_154000_00001_0002_AIS.dat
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
import Bus from '@/utils/eventbus'
import * as echarts from 'echarts'

const visible = ref(false)
const rowData = ref({
  id: '',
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
  color: [
    '#03045e',
    '#023e8a',
    '#0077b6',
    '#00b4d8',
    '#48cae4',
    '#8aebff',
    '#caf0f8',
  ],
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
  series: [
    {
      name: 'Radius Mode',
      type: 'pie',
      radius: [20, 140],
      center: ['19%', '50%'],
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
      data: [],
    },
  ],
}

const chart = ref()
const initChart = () => {
  if (!chart.value) {
    return setTimeout(() => {
      if (document.getElementById('data-info')) {
        chart.value = markRaw(
          echarts.init(document.getElementById('data-info'))
        )
      }
      initChart()
    }, 100)
  }
  chart.value.setOption(option)
  // 设置标题背景色
  document
    .querySelector('.data-info-header')
    // @ts-ignore
    ?.parentNode?.classList?.add('data-info-body')
}

const getAisParseDetail = async () => {
  if (!rowData.value.id) {
    return
  }
  const result = await aisParseDetail(rowData.value.id)
  // @ts-ignore
  option.series[0].data = Object.keys(result.info.msgTotalMap).map(
    (key, index) => {
      return {
        value: result.info.msgTotalMap[key],
        name: `消息${key}`,
      }
    }
  )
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
