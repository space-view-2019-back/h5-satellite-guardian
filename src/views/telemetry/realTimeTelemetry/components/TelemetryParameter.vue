<template>
  <div
    class="card telemetry-parameter mt-3 w-full rounded-xl"
    :class="{ 'show-border-top': !paramGroup.length }"
    :style="{ width: telemetryParameterWidth - 500 + 'px' }"
  >
    <Tabs :value="currentTab" scrollable v-if="paramGroup.length">
      <TabList>
        <Tab :value="item.label" v-for="item in paramGroup" :key="item">
          <span class="font-normal text-white">{{ item.label }}</span>
          <span
            class="clear ml-2 cursor-pointer text-white"
            @click.stop="removeParam(item)"
          >
            ×
          </span>
        </Tab>
      </TabList>
      <TabPanels>
        <TabPanel
          :value="item.label"
          v-for="item in paramGroup"
          :key="item"
          class="base-border h-full rounded-b-xl"
        >
          <!-- 表格头 - 筛选 -->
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
                  <InputText
                    placeholder="请输入搜索内容"
                    class="h-full flex-1"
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
                <div
                  class="update-time base-border text-10 rounded-3xl p-1 px-2"
                >
                  更新时间：2024-5-16 10:10:10
                </div>
              </div>
            </div>

            <!-- 表格体 -->
            <div class="table-body">
              <Table />
            </div>
          </div>
        </TabPanel>
      </TabPanels>
    </Tabs>
    <div v-if="!paramGroup.length" class="m-6 select-none text-center">
      请选择参数
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useAppStore } from '@/store/modules/app'
import {
  computed,
  defineEmits,
  defineProps,
  onMounted,
  withDefaults,
} from 'vue'

import { useGetWidth } from '../../hooks/index'
import Table from './Table.vue'

type PropsType = {
  checkParameter: { label: string; value: string; check: boolean }[]
}

const props = withDefaults(defineProps<PropsType>(), {
  checkParameter: () => [],
})

const Emits = defineEmits(['removeParam'])

// 是否挎包查询
const isExternal = ref(false)
const setIsRxternal = (is: boolean) => {
  isExternal.value = is
}

// 删除参数
const removeParam = (item: any) => {
  Emits('removeParam', item)
}

const currentTab = ref('')

// 已选参数
const paramGroup = computed(() => {
  return props.checkParameter.filter((i) => i.check)
})
watch([() => paramGroup.value], () => {
  // 默认第一个
  if (paramGroup.value.length) {
    currentTab.value = paramGroup.value[0].label
  }
})

/**
 * 动态宽度
 */
const telemetryParameterWidth = useGetWidth()
</script>

<style lang="scss">
.p-tabs {
  height: 100%;
}

.p-tab,
.telemetry-parameter {
  position: relative;
  background-color: #18181b !important;
  border-top: 0 !important;
}

.p-tabpanels {
  height: 100%;
  padding: 0 !important;
}

.show-border-top {
  border-top: 1px solid #555 !important;
}

.p-tablist {
  width: calc(100% + 2px);
  height: 36px !important;
  background-color: #000 !important;
  transform: translateX(-1px);
}

.p-tablist-tab-list {
  background-color: #000 !important;
  border-bottom: 0 !important;

  .p-tab {
    padding: 8px 16px;
    margin-right: 8px;
    cursor: auto;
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
  .p-tablist-active-bar {
    height: 3px;
    background: #a9dfd8;
  }
}

.telemetry-parameter-table {
  .search {
    width: 600px;
    height: 32px;
    padding: 2px;
    background-color: #29282d;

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
      background: #29282d !important;
      border: 0 !important;
    }

    .active-condition {
      color: #29282d !important;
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
