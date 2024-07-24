<template>
  <div class="card mt-3" v-auto-animate>
    <DataTable
      v-model:expandedRows="expandedRows"
      :value="products"
      dataKey="id"
      tableStyle="min-width: 50rem"
      scrollHeight="400px"
      :rowHover="true"
      virtualScroll
      :rows="2"
      :totalRecords="10"
      @row-expand="rowExpand"
    >
      <Column expander style="width: 1px" />
      <Column field="code" header="序号" />
      <Column field="name" header="参数代号">
        <template #body="slotProps">
          <div>
            <img src="@/assets/icons/param-info.svg" alt="" />
            {{ slotProps.data.name }}参数 - 1
          </div>
        </template>
      </Column>
      <Column field="category" header="参数名" />
      <Column field="quantity" header="源码值" />
      <Column field="quantity" header="工程值" />
      <Column field="quantity" header="操作">
        <template #body>
          <div>
            <img src="@/assets/icons/collect.svg" class="cursor-pointer" />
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
import { useAppStore } from '@/store/modules/app'
import * as echarts from 'echarts'
import { markRaw, nextTick, onMounted, ref } from 'vue'

const products = ref([
  {
    id: '1000',
    code: 'f230fh0g3',
    name: 'Bamboo Watch',
    description: '2023-10-10 09:06:66',
    image: 'bamboo-watch.jpg',
    price: 65,
    category: 'Accessories',
    quantity: 24,
    inventoryStatus: 'INSTOCK',
    rating: 5,
    orders: [
      {
        id: '1000-0',
        productCode: 'f230fh0g3',
        date: '2020-09-13',
        amount: 65,
        quantity: 1,
        customer: 'David James',
        status: 'PENDING',
      },
    ],
  },
])

const expandedRows = ref({})
const expandAll = () => {
  expandedRows.value = products.value.reduce(
    // @ts-ignore
    (acc, p) => (acc[p.id] = false) && acc,
    {}
  )
}

// 行展开
const rowExpand = (row: any) => {
  if (row.data.id) {
    nextTick(() => {
      initChart(row.data.id)
    })
  }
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
      backgroundColor: '#1f1f2175',
      textStyle: {
        color: '#fff',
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
        't1',
        '2',
        '3',
        '4',
        '5',
      ],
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
        show: true,
      },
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
        data: [
          820, 932, 901, 934, 1290, 1330, 1320, 820, 932, 901, 934, 1290, 1330,
          1320, 820, 932, 901, 934, 1290, 1330, 1320,
        ],
        type: 'line',
        showSymbol: false,
        lineStyle: {
          width: 2,
        },
      },
    ],
  }
  chartsMap.value[domId].setOption(option)
}

onMounted(() => {
  expandAll()
})
</script>
