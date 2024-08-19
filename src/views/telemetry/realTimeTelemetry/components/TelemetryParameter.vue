<template>
  <div
    class="card telemetry-parameter mt-3 w-full rounded-xl"
    :class="{ 'show-border-top': !paramGroup.length }"
    :style="{ width: telemetryParameterWidth + 'px' }"
  >
    <Tabs
      scrollable
      v-if="paramGroup.length"
      @update:value="updateValue"
      :value="RTTStore.currentTab"
    >
      <TabList>
        <Tab :value="item" v-for="item in paramGroup" :key="item">
          <span class="font-normal text-white">{{ item }}</span>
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
                  :disabled="disableSelect"
                  :class="{
                    'active-condition': !isExternal,
                    disabled: disableSelect,
                  }"
                  @click="setIsRxternal(false)"
                />
                <Tag
                  severity="secondary"
                  class="external base-border h-full cursor-pointer select-none text-xs"
                  value="跨包查询"
                  :class="{
                    'active-condition': isExternal,
                    disabled: disableSelect,
                  }"
                  @click="setIsRxternal(true)"
                />
                <InputText
                  placeholder="请输入搜索内容"
                  class="h-full flex-1"
                  @update:model-value="search"
                  ref="iptRef"
                  v-model="text"
                />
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
            <Table
              :width="telemetryParameterWidth"
              :searchText="searchText"
              :isExternal="isExternal"
            />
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

import { getElementByText, useGetWidth } from '../../hooks/index'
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
const iptRef = ref()
const setIsRxternal = (external: boolean) => {
  if (disableSelect.value) {
    return
  }
  if (external && text.value) {
    RTTStore.setSpanParamsName(text.value)
    RTTStore.setCurrentTab(RTTStore.spanParamsName)
  }
  isExternal.value = external
}
// 跨包查询种禁止切换包内查询按钮
const disableSelect = computed(() => {
  return RTTStore.currentTab.indexOf(RTTStore.paramTitle) > -1
})

// 删除参数
const removeParam = (item: any) => {
  if (item.indexOf(RTTStore.paramTitle) > -1) {
    RTTStore.setSpanParamsName('')
    RTTStore.setSpanParams([])
    isExternal.value = false
    return
  }
  RTTStore.delPackNodes(item)
  Emits('removeParam', item)
}

// 已选参数
const paramGroup = computed(() => {
  if (RTTStore.spanParamsName) {
    return RTTStore.packNodeLabels.concat([RTTStore.spanParamsName])
  }
  return RTTStore.packNodeLabels
})

watch(
  [() => paramGroup.value],
  () => {
    // 默认第一个
    if (paramGroup.value.length) {
      if (
        !RTTStore.currentTab ||
        !paramGroup.value.includes(RTTStore.currentTab)
      ) {
        RTTStore.setCurrentTab(paramGroup.value[0])
        nextTick(() => {
          if (
            document.querySelector('.p-tablist-tab-list')?.parentElement
              ?.scrollLeft
          ) {
            // @ts-ignore
            document.querySelector(
              '.p-tablist-tab-list'
            ).parentElement.scrollLeft = 0
          }
        })
      } else {
        // 修复组件-tags删除后前标签后滑块不滚动的异常
        setTimeout(() => {
          const activeDom: any = getElementByText(
            '.telemetry-parameter .p-tablist-tab-list button span',
            RTTStore.currentTab
          )

          const offsetLeft = activeDom?.parentNode?.offsetLeft || 0

          const activeSpan: any = document.querySelector(
            '.telemetry-parameter  .p-tablist-tab-list .p-tablist-active-bar'
          )
          if (activeSpan) {
            activeSpan.style.left = offsetLeft + 'px'
            // @ts-ignore
            document.querySelector(
              '.p-tablist-tab-list'
            ).parentElement.scrollLeft = offsetLeft ? offsetLeft - 500 : 0
          }
        }, 1)
      }
    }
  },
  { deep: true }
)

const updateValue = (tab: string) => {
  if (tab.indexOf('跨包查询') > -1) {
    isExternal.value = true
  } else {
    isExternal.value = false
  }
  RTTStore.setCurrentTab(tab)
}

/**
 * 动态宽度
 */
const _width = useGetWidth()
const telemetryParameterWidth = computed(() => {
  if (props.isShowCurveGroup) {
    return _width.value - window.innerWidth * 0.34 - 10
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

/**
 * 包内查询
 */
const text = ref()
const searchText = ref('')
const search = (_text: string) => {
  if (isExternal.value && _text) {
    RTTStore.setSpanParamsName(_text)
    RTTStore.setCurrentTab(RTTStore.spanParamsName)
    return
  }
  searchText.value = _text
}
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

.telemetry-parameter-body {
  .telemetry-parameter-body {
    border-top: 1px solid $borderColor;
  }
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
    border-top-left-radius: $tabRadius;
    border-top-right-radius: $tabRadius;

    span {
      color: $notActiveTextColor !important;
    }

    .clear {
      &:hover {
        color: #a9dfd8 !important;
      }
    }
  }

  .p-tab-active {
    span {
      color: $activeTextColor !important;
    }
  }
}

.telemetry-parameter {
  background-color: $baseBGCColor !important;

  .p-tablist-active-bar {
    height: 3px;
    background: linear-gradient(to right, #a8ded7, #5c7a76);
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

.table-header {
  .p-tag {
    &.disabled {
      cursor: no-drop;
    }
  }
}
</style>
