<template>
  <div class="y-transition mt-3 table overflow-hidden">
    <vxe-table
      ref="Table"
      :height="tableHeight"
      border="none"
      show-overflow
      :scroll-y="{ enabled: true, gt: 0 }"
      :data="tableData"
      :style="{ width: props.width - 25 + 'px' }"
      :loading="tableLoading"
    >
      <vxe-column type="seq" width="100" />
      <vxe-column field="paraName" title="参数名" />
      <vxe-column field="paraCode" title="参数代号" />
      <vxe-column field="quantity" title="源码值" />
      <vxe-column field="quantity2" title="工程值" />
      <vxe-column field="address" title="操作">
        <template #default="{ row }">
          <div>
            <img
              src="@/assets/icons/collect.svg"
              class="mr-2 cursor-pointer"
              @click="addCollect(row)"
            />
            <img
              src="@/assets/icons/adsorption.svg"
              class="cursor-pointer"
              @click="addCurveGroup(row)"
            />
          </div>
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts" setup>
import { queryAuthedParamInfo } from '@/api/sat-telemetry/TelemetryFrameModel'
import ChartSuccessDot from '@/assets/icons/ChartSuccessDot.png'
import ChartWarnDot from '@/assets/icons/ChartWarnDot.png'
import { useAppStore } from '@/store/modules/app'
import { useRealTimeTelemetryStore } from '@/store/modules/realTimeTelemetry'
import * as echarts from 'echarts'
import { ref } from 'vue'
import { VXETable } from 'vxe-table'

// 新增收藏
import { useCollect, useCurveGroup } from '../hooks/collect'
// 表格hooks
import { useTableHeight } from '../hooks/useTable'

type PropsType = {
  width: number
  searchText: string
}
const props = withDefaults(defineProps<PropsType>(), {
  width: 0,
  searchText: '',
})

onBeforeMount(() => {
  VXETable.setTheme('dark')
})

const Table = ref()

const RTTStore = useRealTimeTelemetryStore()
const app = useAppStore()

const tableHeight = useTableHeight()

const { addCollect } = useCollect()

const { addCurveGroup } = useCurveGroup()

const tableLoading = ref(true)

const expandConfig = ref({
  toggleMethod({ expanded, row }: any) {
    if (expanded) {
      setTimeout(() => {
        initChart(row.id)
      }, 10)
    }
    return true
  },
})

watch([() => props.width], () => {
  requestAnimationFrame(Table.value.recalculate)
})

/**
 * 表格数据
 */
const tableData = computed(() => {
  if (RTTStore.spanParamsName) {
    return RTTStore.spanParams
  }
  const index =
    RTTStore.packNodeLabels.findIndex((i) => i == RTTStore.currentTab) || 0
  return RTTStore.packNodeItems[index].filter(
    (i: any) =>
      i.paraName?.includes(props.searchText.trim()) ||
      i.paraCode?.includes(props.searchText.trim())
  )
})

/**
 * 跨包查询
 */
watch([() => RTTStore.spanParamsName], () => {
  getSpanParams()
})
const getSpanParams = async () => {
  if (!app.satellite?.id) {
    return
  }
  tableLoading.value = true
  const res = await queryAuthedParamInfo({
    paramInfo: RTTStore.spanParamsName.replace(RTTStore.paramTitle, ''),
    satelliteId: app.satellite.id,
  })

  RTTStore.setSpanParams(res.info)
  tableLoading.value = false
}

// 加载图表
const chartsMap = ref<any>({})
const initChart = (domId: string) => {
  const dom = document.getElementById(domId) as HTMLElement
  if (!dom) return console.log('查找元素失败!', domId)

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

<style lang="scss">
.vxe-table--main-wrapper {
  transition: all 0.3s !important;
}
</style>
