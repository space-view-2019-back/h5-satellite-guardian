<template>
  <div class="chart-grouping ml-3 mt-3 rounded-xl">
    <Tabs :value="currentTab" scrollable v-if="grouping.length">
      <TabList>
        <Tab
          :value="item.id"
          v-for="item in grouping"
          :key="item"
          @click.stop="removeParam"
        >
          <span class="font-normal text-white">{{ item.groupName }}</span>
          <span class="clear ml-2 cursor-pointer text-white">×</span>
        </Tab>
      </TabList>
      <TabPanels class="rounded-b-xl">
        <TabPanel :value="item.id" v-for="item in grouping" :key="item.id">
          <div
            class="chart-list overflow-auto"
            :style="{ height: height + 'px' }"
          >
            <div
              :id="`param-${param.id}`"
              style="height: 224px"
              v-for="param in item.params"
              :key="param.id"
              class="base-border rounded-3xl"
            ></div>
          </div>
        </TabPanel>
      </TabPanels>
    </Tabs>
  </div>
</template>

<script setup lang="ts">
import * as echarts from 'echarts'
import { defineProps, reactive, ref, withDefaults } from 'vue'

type PropsType = {
  tableHeight: number
}
const props = withDefaults(defineProps<PropsType>(), {
  tableHeight: 0,
})

const currentTab = ref('')

const height = computed(() => {
  const headerHeight =
    document.querySelector('.chart-grouping .p-tablist')?.clientHeight || 0
  return props.tableHeight - headerHeight
})

// 删除参数
const removeParam = () => {}

const grouping = [
  {
    id: '1814137544237907968',
    groupName: 'Tes111111111111111111111111t',
    params: [
      { id: 't-1', name: '111' },
      { id: 't-2', name: '222' },
      { id: 't-3', name: '333' },
      { id: 't-4', name: '444' },
      { id: 't-5', name: '555' },
    ],
    subscribe: true,
  },
  {
    id: '1814137544237907969',
    groupName: 'Test2',
    params: [],
    subscribe: true,
  },
]

onMounted(() => {
  if (!currentTab.value) {
    currentTab.value = grouping[0].id
  }
})

watch([() => currentTab.value], () => {
  const list = grouping.find((i) => i.id == currentTab.value)
  if (list?.params) {
    list.params.forEach((i) => {
      initChart(i)
    })
  }
})

// 加载图表
const chartsMap = ref<any>({})
const initChart = (param: any) => {
  setTimeout(() => {
    const domId = `param-${param.id}`
    const dom = document.getElementById(domId) as HTMLElement
    if (dom) {
      chartsMap.value[domId] = markRaw(echarts.init(dom))
      const option = {
        backgroundColor: '#18181b',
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
          backgroundColor: '#171821',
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
                color: '#B6B9BE',
              },
              itemStyle: {
                color: 'yellow',
              },
            },
          ],
        },
        tooltip: {
          trigger: 'axis',
          borderColor: '#565656',
          backgroundColor: '#1f1f2175',
          textStyle: {
            color: '#fff',
          },
          formatter: (param: any) => {
            const data = param[0].data
            const html = `
              <div> ${data.date} </div>
              <div style="display: flex;" > 
                <div style="flex: 1">${param[0].marker} ${data.name}</div>
                <div> <b>${data.value}</b> </div>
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
  }, 1000)
}
onBeforeUnmount(() => {
  chartsMap.value = {}
})
</script>

<style scoped lang="scss">
.p-tablist {
  width: 100% !important;
  height: 35px !important;
  transform: none !important;
}

.chart-grouping {
  width: 480px;
  border-top: 0;

  .p-tabpanels {
    padding: 0;
    background-color: #000;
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
