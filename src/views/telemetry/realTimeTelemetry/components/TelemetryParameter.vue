<template>
  <div
    class="card base-border telemetry-parameter mt-3 overflow-hidden rounded-xl"
    :style="{ width: maxWidth + 'px' }"
  >
    <Tabs :value="currentTab" scrollable>
      <TabList>
        <Tab :value="item.label" v-for="item in paramGroup" :key="item">
          {{ item.label }}
        </Tab>
      </TabList>
      <TabPanels>
        <TabPanel :value="item.label" v-for="item in paramGroup" :key="item">
          <p class="m-0">
            {{ item.label }}
          </p>
        </TabPanel>
      </TabPanels>
    </Tabs>

    <!-- 表格头 - 筛选 -->
    <div class="telemetry-parameter-table m-3">
      <div
        class="table-header flex items-center justify-between overflow-hidden"
      >
        <div class="search base-border rounded-xl">
          <InputGroup class="h-full">
            <Tag
              severity="secondary"
              class="internal h-full cursor-pointer select-none text-xs"
              value="包内查询"
              :class="{ 'active-condition': !isExternal }"
              @click="setIsRxternal(false)"
            />
            <Tag
              severity="secondary"
              class="external h-full cursor-pointer select-none text-xs"
              value="跨包查询"
              :class="{ 'active-condition': isExternal }"
              @click="setIsRxternal(true)"
            />
            <InputText placeholder="请输入搜索内容" class="h-full" />
            <img src="@/assets/icons/search.svg" alt="search" />
          </InputGroup>
        </div>
        <div class="time flex">
          <div class="satellite-time base-border text-10 rounded-3xl p-1 px-2">
            星上时间：2024-5-16 10:10:10
          </div>
          <div class="update-time base-border text-10 rounded-3xl p-1 px-2">
            更新时间：2024-5-16 10:10:10
          </div>
        </div>
      </div>

      <!-- 表格体 -->
      <div class="table-body">
        <Table />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import InputGroup from 'primevue/InputGroup'
import InputText from 'primevue/InputText'
import Tag from 'primevue/Tag'
import Tab from 'primevue/tab'
import TabList from 'primevue/tablist'
import TabPanel from 'primevue/tabpanel'
import TabPanels from 'primevue/tabpanels'
import Tabs from 'primevue/tabs'
import { computed, defineProps, onMounted, withDefaults } from 'vue'

import Table from './Table.vue'

type PropsType = {
  checkParameter: { label: string; value: string; check: boolean }[]
}

const props = withDefaults(defineProps<PropsType>(), {
  checkParameter: () => [],
})

// 是否挎包查询
const isExternal = ref(false)
const setIsRxternal = (is: boolean) => {
  isExternal.value = is
}

const currentTab = ref()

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

const maxWidth = ref(0)
const getWidth = () => {
  const width = document.querySelector('.common-pager-header')?.clientWidth
  if (!width) {
    return setTimeout(() => {
      getWidth()
    }, 100)
  }
  maxWidth.value = width
}
onMounted(() => {
  getWidth()
})
</script>

<style lang="scss">
.p-tab,
.telemetry-parameter {
  background-color: #18181b !important;
}

.telemetry-parameter-table {
  .search {
    width: 600px;
    height: 32px;
    padding: 2px;
    background-color: #29282d;
    .p-tag-secondary {
      background: linear-gradient(#3d3c40, #302f33);
      transition: all 0.7s;
    }

    .internal {
      color: #8e8e8e;
      border-top-left-radius: 8px;
      border-bottom-left-radius: 8px;
    }

    .external {
      color: #8e8e8e;
      border-top-right-radius: 8px;
      border-bottom-right-radius: 8px;
    }

    .p-inputtext {
      height: 22px;
      border: 0 !important;
      background: #29282d !important;
    }

    ::-webkit-input-placeholder {
      /* WebKit browsers */
      color: #999;
      font-size: 12px;
      line-height: 1000px;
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
