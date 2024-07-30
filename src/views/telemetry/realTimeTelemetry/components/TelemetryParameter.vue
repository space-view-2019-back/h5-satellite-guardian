<template>
  <div
    class="card telemetry-parameter mt-3 w-full rounded-xl"
    :class="{ 'show-border-top': !paramGroup.length }"
    :style="{ width: telemetryParameterWidth + 'px' }"
  >
    <Tabs scrollable v-if="paramGroup.length" @update:value="updateValue">
      <TabList>
        <Tab :value="item.label" v-for="item in paramGroup" :key="item.value">
          <span class="font-normal text-white">{{ item.label }}</span>
          <span
            class="clear ml-2 cursor-pointer text-white"
            @click.stop="removeParam(item)"
          >
            ×
          </span>
        </Tab>
      </TabList>
      <div class="telemetry-parameter-body">
        <div class="telemetry-parameter-table m-3">
          <div
            class="table-header flex items-center justify-between overflow-hidden"
          >
            <div class="search base-border rounded-xl">
              <InputGroup class="flex h-full">
                <Tag
                  severity="secondary"
                  class="internal h-full cursor-pointer select-none text-xs"
                  value="包内查询"
                  :class="{ 'active-condition': !isExternal }"
                  @click="setIsRxternal(false)"
                />
                <Tag
                  severity="secondary"
                  class="external base-border h-full cursor-pointer select-none text-xs"
                  value="跨包查询"
                  :class="{ 'active-condition': isExternal }"
                  @click="setIsRxternal(true)"
                />
                <InputText placeholder="请输入搜索内容" class="h-full flex-1" />
                <img
                  src="@/assets/icons/search.svg"
                  alt="search"
                  class="mr-1"
                />
              </InputGroup>
            </div>
            <div class="time flex">
              <div
                class="satellite-time base-border text-10 rounded-3xl p-1 px-2"
              >
                星上时间：2024-5-16 10:10:10
              </div>
              <div class="update-time base-border text-10 rounded-3xl p-1 px-2">
                更新时间：2024-5-16 10:10:10
              </div>
            </div>
          </div>

          <div class="table-body">
            <Table v-if="refresh" :width="telemetryParameterWidth" />
          </div>
        </div>
      </div>
    </Tabs>
    <div
      v-if="!paramGroup.length"
      class="empty-data m-6 select-none text-center"
    >
      请选择参数
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useRealTimeTelemetryStore } from '@/store/modules/realTimeTelemetry'

import { useGetWidth } from '../../hooks/index'
import Table from './Table.vue'

type PropsType = {
  checkParameter: { label: string; value: string; check: boolean }[]
  isShowCurveGroup: boolean
}

const props = withDefaults(defineProps<PropsType>(), {
  checkParameter: () => [],
  isShowCurveGroup: false,
})

const Emits = defineEmits(['removeParam'])
const RTTStore = useRealTimeTelemetryStore()

// 是否挎包查询
const isExternal = ref(false)
const setIsRxternal = (is: boolean) => {
  isExternal.value = is
}

// 删除参数
const removeParam = (item: any) => {
  Emits('removeParam', item)
}

// 已选参数
const paramGroup = computed(() => {
  return props.checkParameter.filter((i) => i.check)
})
watch([() => paramGroup.value], () => {
  // 默认第一个
  if (paramGroup.value.length) {
    RTTStore.setCurrentTab(paramGroup.value[0].label)
  }
})

const updateValue = (tab: string) => {
  RTTStore.setCurrentTab(tab)
}

/**
 * 动态宽度
 */
const _width = useGetWidth()
const telemetryParameterWidth = computed(() => {
  if (Object.keys(RTTStore.curveGroup).length) {
    return _width.value - 500
  }
  return _width.value
})

/**
 * 展示图表组时重刷一次表格
 */
const refresh = ref(true)
watch([() => props.isShowCurveGroup], () => {
  refresh.value = false
  nextTick(() => {
    refresh.value = true
  })
})
</script>

<style lang="scss">
.p-tabs {
  height: 100%;
}

.p-tab,
.telemetry-parameter {
  position: relative;
  border-top: 0 !important;
}

.p-tabpanels {
  padding: 0 !important;
  overflow: hidden;
}

.show-border-top {
  border-top: 1px solid #555 !important;
}

.p-tablist {
  width: calc(100% + 2px);
  min-height: 34px !important;
  background-color: $appBGCColor !important;
  transform: translateX(-1px);
}

.p-tablist-tab-list {
  background-color: $appBGCColor !important;
  border-bottom: 0 !important;

  .p-tab {
    padding: 8px 16px;
    margin-right: 8px;
    cursor: auto;
    background-color: $baseBGCColor !important;
    border: 1px solid #555 !important;
    border-bottom: 0 !important;
    border-top-left-radius: 12px;
    border-top-right-radius: 12px;

    .clear {
      &:hover {
        color: #a9dfd8 !important;
      }
    }
  }
}

.telemetry-parameter {
  background-color: $baseBGCColor !important;

  .p-tablist-active-bar {
    height: 3px;
    background: #a9dfd8;
  }
}

.telemetry-parameter-table {
  background-color: $baseBGCColor !important;

  .search {
    width: 600px;
    height: 32px;
    padding: 2px;
    background-color: $baseBGCColor !important;

    .p-tag-secondary {
      background: #dddee4;
      transition: all 0.7s;
    }

    .internal {
      color: #8e8e8e;
      border-radius: 0;
      border-top-left-radius: 8px;
      border-bottom-left-radius: 8px;
    }

    .external {
      color: #8e8e8e;
      border: 0;
      border-radius: 0;
      border-top-right-radius: 8px;
      border-bottom-right-radius: 8px;
    }

    .p-inputtext {
      height: 22px;
      font-size: 12px;
      line-height: 22px;
      background: $baseBGCColor !important;
      border: 0 !important;
    }

    .active-condition {
      color: $baseBGCColor !important;
      background: #9ccdc7 !important;
    }
  }

  .time {
    color: #888b93;
    user-select: none;
  }
}

.p-inputgroup {
  align-items: center !important;
}
</style>
