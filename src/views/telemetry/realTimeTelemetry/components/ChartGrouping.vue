<template>
  <div class="chart-grouping y-ml10 y-mt10 rounded-xl">
    <Tabs
      :value="currentTab"
      @update:value="updateValue"
      scrollable
      v-if="curveGroupTab && curveGroupTab.length"
    >
      <TabList>
        <Tab :value="item.id" v-for="item in curveGroupTab" :key="item.id">
          <span class="font-normal text-white">{{ item.groupName }}</span>
          <span
            class="clear ml-2 cursor-pointer text-white"
            @click.stop="removeCurve(item)"
          >
            ×
          </span>
        </Tab>
      </TabList>
      <TabPanels class="rounded-b-xl">
        <!-- <TabPanel :value="item.id" v-for="item in curveGroupTab" :key="item.id">
   
        </TabPanel> -->

        <div
          class="chart-list overflow-auto"
          :style="{ height: height + 'px' }"
        >
          <div
            :id="`param-${param.id}`"
            style="height: 224px"
            v-for="param in curveGroup"
            :key="param.id"
            class="base-border rounded-3xl"
          ></div>
        </div>
      </TabPanels>
    </Tabs>
  </div>
</template>

<script setup lang="ts">
import { useAppStore } from '@/store/modules/app'
import { useRealTimeTelemetryStore } from '@/store/modules/realTimeTelemetry'
import EventBus from '@/utils/eventbus'
import * as echarts from 'echarts'

import { getElementByText } from '../../hooks/index'

type PropsType = {
  tableHeight: number
}
const props = withDefaults(defineProps<PropsType>(), {
  tableHeight: 0,
})

const RTTStore = useRealTimeTelemetryStore()
const app = useAppStore()

const currentTab = ref('')
const updateValue = (tab: string) => {
  currentTab.value = tab
}

const height = computed(() => {
  // const headerHeight =
  //   document.querySelector('.chart-grouping .p-tablist')?.clientHeight || 0
  return props.tableHeight - 36
})

// 删除参数
const removeCurve = (curve: string) => {
  RTTStore.removeCurve(curve)

  // 修复组件-tags删除后前标签后滑块不滚动的异常
  setTimeout(() => {
    const activeDom: any = getElementByText(
      '.chart-grouping .p-tablist-tab-list button span',
      currentTab.value
    )

    const activeSpan: any = document.querySelector(
      '.chart-grouping .p-tablist-tab-list .p-tablist-active-bar'
    )
    if (activeSpan) {
      activeSpan.style.left = activeDom?.parentNode?.offsetLeft + 'px'
    }
  }, 1)
}

const changeChartList = () => {
  if (Array.isArray(curveGroup.value)) {
    curveGroup.value.forEach((i) => {
      if (!chartsMap.value[i]) {
        initChart(i)
      }
    })
  }
}

watch([() => currentTab.value], () => {
  changeChartList()
})
onMounted(() => {
  EventBus.$on('changeGroupLength', () => {
    changeChartList()
  })
})
onBeforeUnmount(() => {
  EventBus.$off('changeGroupLength')
})

// 加载图表
const chartsMap = ref<any>({})
const initChart = (param: any) => {
  nextTick(() => {
    const domId = `param-${param.id}`
    const dom = document.getElementById(domId) as HTMLElement
    if (dom) {
      chartsMap.value[domId] = markRaw(echarts.init(dom))
      const option = {
        backgroundColor: '#29282d',
        color: [
          '#fac858',
          '#91cc75',
          '#5470c6',
          '#ee6666',
          '#73c0de',
          '#3ba272',
          '#fc8452',
          '#9a60b4',
          '#ea7ccc',
        ],
        legend: {
          left: '5%',
          top: '5%',
          itemWidth: 20,
          itemHeight: 10,
          backgroundColor: '#a9dfd8',
          padding: [3, 20, 3, 10],
          borderRadius: 8,
          textStyle: {
            lineHeight: 14,
          },
          data: [
            {
              name: '中文',
              icon: 'circle',
              textStyle: {
                fontSize: 11,
                color: '#47464b',
              },
              itemStyle: {
                color: '#fcb859',
              },
            },
          ],
        },
        tooltip: {
          trigger: 'axis',
          borderColor: '#565656',
          backgroundColor: '#1f1f2175',
          padding: [0, 0, 0, 0],
          textStyle: {
            color: '#fff',
          },
          formatter: (param: any) => {
            const data = param[0].data
            const html = `
            <div style="backdrop-filter: blur(10px); padding: 10px">
              <div> ${data.date} </div>
              <div style="display: flex;" > 
                <div style="flex: 1">${param[0].marker} ${data.name}</div>
                <div> <b>${data.value}</b> </div>
              </div>
            </div>
            `
            return html
          },
        },
        xAxis: {
          type: 'category',
          data: [
            'Mon',
            'Tue',
            'Wed',
            'Thu',
            'Fri',
            'Sat',
            'Sun',
            'Mon',
            'Tue',
            'Wed',
            'Thu',
            'Fri',
            'Sat',
            'Sun',
            'Mon',
            'Tue',
            'Wed',
            'Thu',
            'Fri',
            'Sat',
            'Sun',
          ],
          minorSplitLine: {
            show: false,
          },
          splitLine: {
            show: false,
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
          axisTick: {
            show: false,
          },
        },
        grid: {
          top: '25%',
          left: '3%',
          right: '3%',
          bottom: '3%',
          containLabel: true,
        },
        series: [
          {
            name: '中文',
            data: [
              { value: 100, name: '名称', date: '2023-10-10 09:06:66' },
              { value: 10, name: '名称', date: '2023-10-10 09:06:66' },
              { value: 33, name: '名称', date: '2023-10-10 09:06:66' },
              { value: 22, name: '名称', date: '2023-10-10 09:06:66' },
              { value: 44, name: '名称', date: '2023-10-10 09:06:66' },
              { value: 55, name: '名称', date: '2023-10-10 09:06:66' },
              { value: 66, name: '名称', date: '2023-10-10 09:06:66' },
              { value: 77, name: '名称', date: '2023-10-10 09:06:66' },
              { value: 123, name: '名称', date: '2023-10-10 09:06:66' },
            ],
            type: 'line',
            showSymbol: false,
            lineStyle: {
              width: 2,
              color: '#a9dfd8',
            },
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: '#9cccc6 ',
                },
                {
                  offset: 1,
                  color: '#29282d',
                },
              ]),
            },
          },
        ],
      }
      chartsMap.value[domId].setOption(option)
    } else {
      return console.log('dom元素未找到')
    }
  })
}
onBeforeUnmount(() => {
  chartsMap.value = {}
})

const curveGroupTab = computed(() => {
  let satelliteId = app.satellite?.id || ''
  return RTTStore.curveGroup[satelliteId]
})

watch(
  [() => curveGroupTab.value],
  () => {
    if (!currentTab.value) {
      currentTab.value = curveGroupTab.value[0].id
    }
    nextTick(() => {
      changeChartList()
    })
  },
  { deep: true }
)

const curveGroup = computed(() => {
  return curveGroupTab.value?.find((i) => i.id == currentTab.value).params || []
})
</script>

<style scoped lang="scss">
.p-tablist {
  width: 100% !important;
  height: 34px !important;
  transform: none !important;
}

.chart-grouping {
  width: 34vw;
  border-top: 0;

  .p-tabpanels {
    padding: 0;
    background-color: $appBGCColor;
  }

  :deep(.p-tablist-active-bar) {
    height: 3px;
    background: linear-gradient(to right, #a8ded7, #5c7a76);
  }

  .chart-list {
    div {
      margin-bottom: 10px;
      overflow: hidden;

      &:nth-child(1) {
        color: #1f1f2175;
        border-top-left-radius: 0;
        border-top-right-radius: 0;
      }
    }
  }
}
</style>
