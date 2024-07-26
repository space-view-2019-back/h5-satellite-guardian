<template>
  <div class="card mt-3 overflow-hidden" v-auto-animate v-if="refresh">
    <DataTable
      v-model:expandedRows="expandedRows"
      :value="products"
      :rowHover="true"
      dataKey="id"
      scrollable
      :scrollHeight="tableHeight + 'px'"
      @row-expand="rowExpand"
      @row-collapse="rowCollapse"
      expandedRowIcon=""
      :virtualScrollerOptions="{ itemSize: itemSize }"
    >
      <!--  -->
      <Column expander style="width: 1px" />
      <Column field="code" header="序号">
        <template #body="slotProps">
          {{ slotProps.index + 1 }} | {{ tableHeight }}
        </template>
      </Column>
      <Column field="name" header="参数代号">
        <template #body="slotProps">
          <div>
            <img src="@/assets/icons/param-info.svg" alt="" />
            {{ slotProps.data.paraCode }}
          </div>
        </template>
      </Column>
      <Column field="paraName" header="参数名" />
      <Column field="quantity" header="源码值" />
      <Column field="quantity" header="工程值" />
      <Column field="quantity" header="操作">
        <template #body>
          <div>
            <img src="@/assets/icons/collect.svg" class="mr-2 cursor-pointer" />
            <img src="@/assets/icons/adsorption.svg" class="cursor-pointer" />
          </div>
        </template>
      </Column>
      <template #expansion="slotProps">
        <div>
          <div :id="slotProps.data.id" style="height: 160px"></div>
        </div>
      </template>
    </DataTable>
  </div>
</template>

<script lang="ts" setup>
import ChartSuccessDot from '@/assets/icons/ChartSuccessDot.png'
import ChartWarnDot from '@/assets/icons/ChartWarnDot.png'
import { useAppStore } from '@/store/modules/app'
import { useRealTimeTelemetryStore } from '@/store/modules/realTimeTelemetry'
import * as echarts from 'echarts'
import { markRaw, nextTick, ref } from 'vue'

import { useTableHeight } from '../hooks/useTable'

const RTTStore = useRealTimeTelemetryStore()

const tableHeight = useTableHeight()

// 表格单行高度
const itemSize = ref(46)

let timer: any = 0
let scrollTo = 0
watch([() => tableHeight.value], () => {
  if (refresh.value) {
    scrollTo =
      document.querySelector('.telemetry-parameter-table .p-virtualscroller')
        ?.scrollTop || 0
  }
  refresh.value = false
  clearTimeout(timer)
  timer = setTimeout(() => {
    nextTick(() => {
      refresh.value = true
      nextTick(() => {
        onscroll()
        const tableDom = document.querySelector(
          '.telemetry-parameter-table .p-virtualscroller'
        ) as HTMLElement
        tableDom.scrollTop = scrollTo
      })
    })
  }, 100)
})

// 滚动超出范围后折叠元素
const onscroll = () => {
  const scrollDom = document.querySelector(
    '.telemetry-parameter-table .p-virtualscroller'
  ) as HTMLElement
  if (scrollDom) {
    let _scrollTop = 0
    scrollDom.addEventListener('scroll', (e: any) => {
      const scrollTop = e.target.scrollTop
      //  此时第一行为
      let len = scrollTop / itemSize.value
      // 向下滚动
      if (scrollTop > _scrollTop) {
        // 之前的8行后全部折叠
        const collapses = rowExpandLens.filter((i) => Number(i) + 10 < len)
        console.log(collapses, 'collapses')
      } else {
      }
      _scrollTop = scrollTop
    })
  } else {
    return setTimeout(() => {
      console.log('setTimeout')
      onscroll()
    }, 100)
  }
}

onMounted(() => {
  onscroll()
})

const refresh = ref(true)

const products = computed(() => {
  return RTTStore.packNodes
})

watch([() => products.value], () => {
  expandAll()
})

const expandedRows = ref({})
const expandAll = () => {
  const obj: { [key: string]: boolean } = {}
  products.value.forEach((i, index) => {
    if (i.id) {
      obj[i.id] = false
      // @ts-ignore
      i['_index'] = index
    }
  })
  console.log(products.value, 'products.value')
}

// 行展开
let rowExpandLens: string[] = []
const rowExpand = (row: any) => {
  if (row.data.id) {
    nextTick(() => {
      initChart(row.data.id)
    })
    rowExpandLens.push(row.data['_index'])
  }
}

// 行折叠
const rowCollapse = (row: any) => {
  rowExpandLens = rowExpandLens.filter((i) => i != row.data['_index'])
}

// 加载图表
const chartsMap = ref<any>({})
const initChart = (domId: string) => {
  const dom = document.getElementById(domId) as HTMLElement
  if (!dom) return console.log('查找元素失败!')

  chartsMap.value[domId] = markRaw(echarts.init(dom))

  const option = {
    tooltip: {
      trigger: 'axis',
      borderColor: '#565656',
      backgroundColor: '#1f1f21d5',
      confine: true,
      textStyle: {
        color: '#fff',
      },
    },
    color: ['#caced6'],
    xAxis: {
      type: 'category',
      data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      axisLine: {
        lineStyle: {
          show: true, //是否显示坐标轴轴线，
          color: '#E5E5E5', //x轴轴线的颜色
          width: 1, //x轴粗细
        },
      },
      axisTick: {
        show: false,
      },
    },
    yAxis: {
      type: 'value',
      splitLine: {
        show: false,
      },
      axisLine: {
        show: false,
      },
    },
    formatter: (param: any) => {
      const font8 = 'font-size: 10px;'
      const font10 = 'font-size: 14px;'
      const color = 'color: #8e8e8e;'
      const tag = `background: #303737; border: 1px solid #799a96; border-radius: 4px; height: 22px; padding: 0 4px;`

      let paramHtml = `
        <div class="flex" style="${font10}; ${color}">
         星上时间： 2023-10-11 09:08:44 </div>

        <div class="mt-3 font-bold" style="${font10}${color}"> 遥测参数 </div>
        <div class="flex pt-3 pb-2" style="border-bottom: 1px solid #fff">  
          <div style="${font8}  " class="flex-1 flex items-center">${param[0].marker} 周期计数(XS001)</div>
          <div class="flex-1 " style="${font8}">175</div>
        </div>

      `

      let logHtml = `
        <div>
          <div style="${font10} ${color}" class="mt-3 font-bold">指令上注日志</div>
          <div class="flex items-center mt-3">
            <div class="flex-1 flex">
              <div style="${tag}">AIS指令上注信息</div> 
            </div>
            <div class="flex-1">
              指令上注成功
            </div>
          </div>
        </div>
      `
      let logInfo = [
        '前判中....',
        '判断完成.....',
        '待发送至[七台]',
        '发送至七台成功',
        '后判中....',
      ]
        .map((i) => `<div> ${i} </div>`)
        .toString()
        .replaceAll(',', '')

      let footer = `
        <div class="flex mt-3">
          <div class="flex-1 flex items-center" style="${font10}"> 
            <div style="${tag}">下传程控指令上注信息</div>
          </div>
          <div class="flex-1"> 
            ${logInfo}
          </div>
        </div>
      `

      return `
        <div style="width: 344px; ">
          ${paramHtml + logHtml + footer}
        </div>
      `
    },

    grid: {
      top: '10%',
      left: '0%',
      right: '0%',
      bottom: '2%',
      containLabel: true,
    },
    series: [
      {
        data: [820, 932, 901, 934, 1290, 1330, 1320],
        type: 'line',
        showSymbol: false,
        smooth: true,
        lineStyle: {
          width: 2,
        },
        markPoint: {
          // symbol: 'triangle', // 设置标记形状为三角形,也可以使用其它类型的
          data: [
            {
              name: '特定数据点', // 标记名称（可选）
              coord: ['Tue', '920'], // 指定数据点的坐标
              symbolSize: [10, 10], // 调整标记大小（可根据需要调整）
              symbol: `image://${ChartWarnDot}`,
              itemStyle: {
                color: 'red', // 设置标记颜色（可选）
              },
            },
            {
              name: '特定数据点', // 标记名称（可选）
              coord: ['Fri', '1260'], // 指定数据点的坐标
              symbolSize: [10, 10], // 调整标记大小（可根据需要调整）
              symbol: `image://${ChartSuccessDot}`,
              itemStyle: {
                color: 'red', // 设置标记颜色（可选）
              },
            },
          ],
        },
        // markLine: {
        //   data: [
        //     {
        //       name: 'X 轴值为 100 的竖直线',
        //       xAxis: 'Tue',
        //       yAxis: 200,
        //     },
        //   ],
        // },
      },
    ],
  }
  chartsMap.value[domId].setOption(option)
}
</script>
