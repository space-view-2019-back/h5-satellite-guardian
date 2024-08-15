<template>
  <div
    class="chart telemetry-frame y-mt10 rounded-xl p-3 pb-0"
    :style="{ width: props.width + 'px' }"
  >
    <div class="header flex items-center justify-between">
      <div class="time-start text-8">2023-10-24 21:22:12</div>
      <div class="status text-8">已过境1730分45秒</div>
      <div class="time-end text-8">2023-10-24 21:30:12</div>
    </div>
    <div class="line"></div>
    <div id="chart"></div>
  </div>
</template>

<script lang="ts" setup>
import { queryFrameQualityData } from '@/api/sat-telemetry/TelemetryFrameModel'
import { useAppStore } from '@/store/modules/app'
// import down from '@/assets/icons/down.png'
import * as echarts from 'echarts'
import { markRaw } from 'vue'

import { useGetWidth } from '../../hooks/index'

type PropsType = {
  width: number
}
const props = withDefaults(defineProps<PropsType>(), {
  width: 0,
})

const app = useAppStore()

const smartUpdateFrameQualityChart = async () => {
  if (!app.satellite?.id) {
    return
  }
  const res = await queryFrameQualityData({
    planId: '1813055662211420162',
    satelliteId: app.satellite?.id,
  })
  const options = {
    legend: {
      top: '3%',
      right: '20%',
      itemWidth: 16,
      itemHeight: 8,

      textStyle: {
        color: '#e7eff9',
        fontSize: 8,
      },
      data: ['正确帧', '错误帧', '无遥测帧'],
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        // 坐标轴指示器，坐标轴触发有效
        type: 'shadow', // 默认为直线，可选为：'line' | 'shadow'
      },
    },
    backgroundColor: '#29282d',
    toolbox: {
      top: '-3%',
      feature: {
        saveAsImage: {
          // icon: `image://${down}`,
          // width: 100,
          title: '保存',
        },
      },
    },
    grid: {
      top: '30%',
      left: '0%',
      right: '0%',
      bottom: '2%',
      containLabel: true,
    },
    xAxis: [
      {
        type: 'category',
        data: res.info.timeList,
        splitLine: {
          show: false,
        },
        axisLine: {
          lineStyle: {
            show: false, //是否显示坐标轴轴线，
            color: '#E5E5E5', //x轴轴线的颜色
            width: 1, //x轴粗细
          },
        },
      },
    ],
    yAxis: [
      {
        type: 'value',
        splitLine: {
          show: false,
        },
        axisLine: {
          lineStyle: {
            show: false, //是否显示坐标轴轴线，
            color: '#E5E5E5', //x轴轴线的颜色
            width: 1, //x轴粗细
          },
        },
      },
    ],
    series: [
      {
        name: '正确帧',
        type: 'bar',
        stack: '遥测帧',
        data: res.info.rightCountList,
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#19b9b9' },
            { offset: 1, color: '#353439' },
          ]),
        },
        large: true,
      },
      {
        name: '错误帧',
        type: 'bar',
        stack: '遥测帧',
        data: res.info.wrongCountList,
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#e37747' },
            { offset: 1, color: '#39373b' },
          ]),
        },
        large: true,
      },
      {
        name: '无遥测帧',
        type: 'bar',
        stack: '遥测帧',
        data: res.info.emptyCountList,
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#818184' },
            { offset: 1, color: '#2f2e33' },
          ]),
        },
        large: true,
      },
    ],
  }

  chart.value.setOption(options)
}

watch([() => app.satellite], () => {
  smartUpdateFrameQualityChart()
})

const chart = ref()
onMounted(() => {
  chart.value = markRaw(echarts.init(document.getElementById('chart')))
  smartUpdateFrameQualityChart()
  setTimeout(() => {
    chart.value.resize()
  }, 100)
})

/**
 * 动态宽度
 */
const chartWidth = useGetWidth()

watch([() => chartWidth.value], () => {
  if (chartWidth.value > 300) {
    chart.value.resize()
  }
})

watch([() => props.width], () => {
  nextTick(() => {
    chart.value.resize()
  })
})

// async smartUpdateFrameQualityChart (planId) {
//       while (true) {
//         if (this.currentPlan && this.currentPlan.id === planId) {
//           /* 如果 当前时间-预计结束时间>10分钟不再更新 */
//           let {
//             scheduledStartTime,
//             scheduledEndTime
//           } = this.currentPlan
//           if (this.$dateUtil.duration(scheduledEndTime, new Date(), 'minutes') > 15) {
//             /* 过境超过15分钟，仅更新一次 */
//             await this.updateFrameQualityChart(planId)
//             break
//           }
//           /* 如果 预计开始时间-当前时间>10分钟 */
//           if (this.$dateUtil.duration(new Date(), scheduledStartTime, 'minutes') > 10) {
//             /* 离过境还有超过10分钟，10秒更新一次 */
//             await this.updateFrameQualityChart(planId)
//             await this.$threadUtil.sleep(10000)
//             continue
//           }
//           await this.updateFrameQualityChart(planId)
//           await this.$threadUtil.sleep(800)
//         } else {
//           /* 圈次更换了，终止循环 */
//           break
//         }
//       }
//     }
</script>

<style scoped lang="scss">
.chart {
  height: 167px;
  background-color: #29282d;
  border: 1px solid #565656;

  .header {
    height: 22px;
  }

  .line {
    height: 2px;
    background-color: var(--PrimaryColor);
    border-radius: 2px;
  }

  #chart {
    height: 100px;
    margin-top: 10px;
  }
}
</style>
