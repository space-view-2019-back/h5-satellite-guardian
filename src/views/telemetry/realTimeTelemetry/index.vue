<template>
  <div class="w-full">
    <!-- 参数头 -->
    <ConstellationPageHeader
      @change-satellite="changeSatellite"
      @change-show-pager-main="changeShowPagerMain"
    >
      <!-- 圈次 -->
      <div class="circle-times flex h-full items-center">
        <div class="status mr-3 flex items-center">
          <div class="label text-xs">已过境:</div>
          <div class="time text-xs">1707分20秒</div>
        </div>
        <div class="control mr-3 flex items-center">
          <img
            src="@/assets/icons/exhibitionhall.svg"
            class="mr-3 cursor-pointer"
            alt="exhibitionhall"
          />
          <img
            src="@/assets/icons/reset.svg"
            class="mr-3 cursor-pointer"
            alt="reset"
          />
          <span class="speed">1X</span>
        </div>
        <div class="name mr-3 cursor-pointer text-xs">MV03_2407111143</div>
      </div>

      <template #footer>
        <div class="pager-header-main px-3 py-4" v-if="showPagerMain">
          <div class="ConstellationPageHeader-satellite-list flex">
            <div class="left-label">
              <span class="text-base">分类</span>
            </div>
            <div
              class="right-choices ml-3 flex flex-1 flex-wrap items-center px-3"
              v-auto-animate
            >
              <div class="card flex select-none flex-wrap gap-4">
                <div class="flex items-center">
                  <Checkbox
                    v-model="checkAll"
                    inputId="ingredient1"
                    name="all"
                    :binary="true"
                  />
                  <label for="ingredient1" class="ml-2">全选</label>
                </div>
                <div class="flex flex-wrap items-center">
                  <div
                    v-for="(item, index) in checkboxList"
                    :key="index"
                    class="m-2 ml-0 mr-6 w-48"
                  >
                    <Checkbox
                      v-model="item.check"
                      :inputId="item.value"
                      :name="item.label"
                      :binary="true"
                    />
                    <label :for="item.value" class="ml-2">
                      {{ item.label }}
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </template>
    </ConstellationPageHeader>

    <!--  遥测帧 -->
    <TelemetryFrame />

    <!-- 遥测参数 -->
    <TelemetryParameter
      class="y-transition"
      :check-parameter="checkboxList"
      :style="{ height: tableHeight + 'px' }"
    />
  </div>
</template>
<script lang="ts" setup>
import { queryAuthedParamGroup } from '@/api/sat-basic/UserModel'
import {
  Satellite,
  queryAuthedParamGroupRES,
} from '@/api/sat-basic/types/UserModelTypes'
import ConstellationPageHeader from '@/components/ConstellationPageHeader/index.vue'
import { useAppStore } from '@/store/modules/app'
import Checkbox from 'primevue/checkbox'
import { watch } from 'vue'

import TelemetryFrame from './components/TelemetryFrame.vue'
import TelemetryParameter from './components/TelemetryParameter.vue'

const app = useAppStore()

const checkAll = ref(false)
watch([() => checkAll.value], () => {
  setcheckAll()
})

const setcheckAll = () => {
  checkboxList.value.forEach((i) => (i.check = checkAll.value))
}

// 展开面包屑
const showPagerMain = ref(false)
const changeShowPagerMain = (show: boolean) => {
  showPagerMain.value = show
}

const appHeight = ref(0)
onMounted(() => {
  appHeight.value = document.querySelector('.app-main')?.clientHeight || 0
})
const tableHeight = computed(() => {
  const chartHeight =
    document.querySelector('.telemetry-frame')?.clientHeight || 0
  document.querySelector('.telemetry-frame')?.clientHeight || 0
  return appHeight.value - (app.constellationPageHeight + chartHeight) - 50
})

// 卫星更变
// 卫星参数
const satelliteParam = ref()
// 参数复选框
const checkboxList = ref<{ label: string; value: string; check: boolean }[]>([])
const changeSatellite = () => {
  if (!Object.keys(paramGroup.value).length || !app.satellite?.id) {
    return setTimeout(() => {
      changeSatellite()
    }, 200)
  }
  if (app.satellite?.id) {
    satelliteParam.value = paramGroup.value[app.satellite?.id]
    checkboxList.value = Object.keys(satelliteParam.value).map((i) => ({
      label: i,
      value: i,
      check: false,
    }))
  }
}

const paramGroup = ref<queryAuthedParamGroupRES>({})
onMounted(async () => {
  const res = await queryAuthedParamGroup()
  paramGroup.value = res.info
})
</script>

<style lang="scss" scoped>
.circle-times {
  .status {
    padding: 4px 8px;
    height: 32px;
    border-radius: 24px;
    background-color: #343436;
  }

  .speed {
    display: inline-block;
    width: 32px;
    height: 32px;
    line-height: 32px;
    text-align: center;
    border-radius: 50%;
    color: #a9dfd8;
    cursor: pointer;
    user-select: none;
    background-color: #343436;
  }
}
</style>
