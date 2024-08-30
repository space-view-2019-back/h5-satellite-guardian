<template>
  <div class="table">
    <vxe-table
      :row-config="{
        height: 146,
      }"
      :class="{ 'vxe-loading': tableLoading }"
      show-overflow
      :data="tableData"
      :loading="tableLoading"
      align="center"
      :height="tableHeight"
      :scroll-y="{ enabled: true, gt: 0 }"
      :style="{ width: props.width - 25 + 'px' }"
    >
      <vxe-column type="seq" width="70" />
      <vxe-column field="fileName" title="文件名" />
      <vxe-column field="sateName" title="所属星" />
      <vxe-column field="fileSize" title="文件大小">
        <template #default="{ row }">
          <div>
            <div>{{ getSize(row.fileSize) }}</div>
          </div>
        </template>
      </vxe-column>
      <vxe-column field="success" title="文件有效性">
        <template #default="{ row }">
          <div class="effectiveness">
            <div v-if="row.valid" class="success">
              <Tag severity="success" value="有效" />
            </div>
            <div v-else>
              <Tag severity="danger" value="失效" />
            </div>
          </div>
        </template>
      </vxe-column>
      <vxe-column field="obsPath" title="文件路径 " />
      <vxe-column field="createTime" title="创建时间" />
      <vxe-column field="sourceType" title="文件来源 ">
        <template #default="{ row }">
          <div>
            {{ getSourceTypeLabel(row.sourceType) }}
          </div>
        </template>
      </vxe-column>
      <vxe-column field="info" title="数据详情">
        <template #default="{ row }">
          <div>
            <div v-if="row.valid">
              <div
                class="bg-background flex select-none items-center justify-center"
                @click="showDataInfo(row)"
              >
                <h1
                  class="cursor-pointer border-b border-blue-500 text-xs text-blue-500"
                >
                  数据详情
                </h1>
              </div>
            </div>
            <div v-else>-</div>
          </div>
        </template>
      </vxe-column>
      <vxe-column field="sourceType2" title="推送渠道">
        <template #default>
          <div class="select-none">
            <div class="channel flex items-center justify-center">
              <span>船讯网</span>
              <span
                class="icon ml-2 flex cursor-pointer items-center justify-center"
              >
                <svg-icon icon-class="down" size="10px" color="#e7eff9" />
              </span>
              <span
                class="icon ml-2 flex cursor-pointer items-center justify-center"
              >
                <svg-icon icon-class="repeat" size="10px" color="#e7eff9" />
              </span>
            </div>
            <div class="channel flex items-center justify-center">
              <span>欧海星</span>
              <span
                class="icon ml-2 flex cursor-pointer items-center justify-center"
              >
                <svg-icon icon-class="down" size="10px" color="#e7eff9" />
              </span>
              <span
                class="icon ml-2 flex cursor-pointer items-center justify-center"
              >
                <svg-icon icon-class="repeat" size="10px" color="#e7eff9" />
              </span>
            </div>
          </div>
        </template>
      </vxe-column>
      <vxe-column field="pushStatus" title="推送状态" width="240px">
        <template #default="{ row }">
          <div>
            <div class="CXW">
              <div v-for="(item, j) in row.CXWProgress" :key="j">
                <div class="success progress-item" v-if="item.pushStatus == 2">
                  <div>
                    <ProgressBar :value="item.value" :showValue="false" />
                  </div>
                  <div class="flex justify-between">
                    <span class="text-10">推送成功</span>
                    <span class="text-10">{{ item.value }}%</span>
                  </div>
                </div>
                <div class="progress-item" v-if="item.pushStatus == 1">
                  <ProgressBar :value="item.value" :showValue="false" />
                  <div class="flex justify-between">
                    <span class="text-10">推送中</span>
                    <span class="text-10">{{ item.value }}%</span>
                  </div>
                </div>
                <div class="error progress-item" v-if="item.pushStatus == 3">
                  <ProgressBar :value="item.value" :showValue="false" />
                  <div class="flex justify-between">
                    <span class="text-10">推送失败</span>
                    <span class="text-10">{{ item.value }}%</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="OHX">
              <div v-for="(item, j) in row.OHXProgress" :key="j">
                <div class="success progress-item">
                  <div>
                    <ProgressBar :value="item.value" :showValue="false" />
                  </div>
                  <div class="flex justify-between">
                    <span class="text-10">推送成功</span>
                    <span class="text-10">{{ item.value }}%</span>
                  </div>
                </div>
                <div class="progress progress-item">
                  <ProgressBar :value="item.value" :showValue="false" />

                  <div class="progress-item flex justify-between">
                    <span class="text-10">推送中</span>
                    <span class="text-10">{{ item.value }}%</span>
                  </div>
                </div>
                <div class="error progress-item">
                  <ProgressBar :value="item.value" :showValue="false" />
                  <div class="flex justify-between">
                    <span class="text-10">推送失败</span>
                    <span class="text-10">{{ item.value }}%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </template>
      </vxe-column>
    </vxe-table>

    <!-- 分页 -->
    <div class="paginator flex items-center justify-center">
      <span>共{{ total }}条</span>
      <Paginator
        ref="paginatorRef"
        :first="(current - 1) * 10"
        v-model:rows="pageSize"
        :totalRecords="total"
        :rowsPerPageOptions="[10, 20, 30]"
        :template="{
          default:
            'RowsPerPageDropdown FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink JumpToPageInput',
        }"
        @page="onPageChange"
      />
      <span>前往</span>
      <InputText type="text" v-model="current" @keyup.enter="changePage" />
      <span>页</span>
    </div>

    <!-- 数据详情弹窗 -->
    <DataInfo />
  </div>
</template>

<script setup lang="ts">
import { aisFileListApi } from '@/api/sat-ais-monitor/index'
import SvgIcon from '@/components/SvgIcon/index.vue'
import Bus from '@/utils/eventbus'
import { VXETable } from 'vxe-table'

import {
  getSourceTypeLabel,
  pushChannels,
  sourceTypes,
  statusTypes,
} from '../config/index'
import DataInfo from './DataInfo.vue'

type PropsType = {
  width: number
}
const props = withDefaults(defineProps<PropsType>(), {
  width: 0,
})

onBeforeMount(() => {
  VXETable.setTheme('dark')
})

const value = ref('')

const search = ref()
onMounted(() => {
  // 接受查询参数
  Bus.$on('search-query', (query: any) => {
    search.value = query
    getAisFileLis()
  })
  window.addEventListener('resize', () => {
    getTableHeight()
  })
  getTableHeight()
})

const tableLoading = ref(false)
const tableData = ref([])
const total = ref(0)
const current = ref(1)
const pageSize = ref(10)

const getAisFileLis = async () => {
  const query = search.value
  if (!query.start && !query.end) {
    return
  }
  tableLoading.value = true
  const _data = {
    startDate: query.start,
    endDate: query.end,
    satelliteIds: null,
    pushChannel: query.pushChannel?.code,
    pushStatus: query.pushStatus?.code,
    sourceType: query.sourceType?.code,
    current: current.value,
    size: pageSize.value,
  }
  if (query.satelliteId) {
    _data.satelliteIds = query.satelliteId.map((i: any) => i.key)
  }
  const res = await aisFileListApi(_data)
  tableData.value = res.info.records.map((i: any) => {
    const keys = Object.keys(i.aisPushChannelMap)
    if (keys.length) {
      keys.forEach((key) => {
        // 船讯网
        if (key == '1') {
          i.CXWProgress = getProgressObject(i.aisPushChannelMap[key])
        }
        // 欧海星
        if (key == '2') {
          i.OHXProgress = getProgressObject(i.aisPushChannelMap[key])
        }
      })
      if (!i.CXWProgress) {
        i.CXWProgress = []
      }
      if (!i.OHXProgress) {
        i.OHXProgress = []
      }
    } else {
      i.CXWProgress = []
      i.OHXProgress = []
    }
    return i
  })

  console.log(tableData.value, 'tableData.value')

  total.value = Number(res.info.total)
  tableLoading.value = false
}

const paginatorRef = ref()
const onPageChange = (event: any) => {
  current.value = event.page + 1
}
const changePage = (val: number) => {
  if (paginatorRef.value) {
    paginatorRef.value.changePage(val - 1)
  }
}

watch([() => pageSize.value, () => current.value], () => {
  getAisFileLis()
})

const getSize = (size: number | string) => {
  if (size == '0') {
    return '0m'
  }
  return (Number(size) / 1024 / 1024).toFixed(2) + 'm'
}

/**
 * 动态获取表格高度
 */
const tableHeight = ref(0)
const getTableHeight = () => {
  const main = document.querySelector('.app-content')?.clientHeight || 0
  const search = document.querySelector('.search-query')?.clientHeight || 0
  if (!main || !search) {
    return setTimeout(() => {
      getTableHeight()
    }, 100)
  }
  tableHeight.value = main - search - 8 - 85
}

// 打开数据详情
const showDataInfo = (row: any) => {
  Bus.$emit('openDataInfo', row)
}

//
const getProgressValue = (data: any): number => {
  if (data.aisTotalInfo) {
    const aisTotalInfo = JSON.parse(data.aisTotalInfo)
    return data.pushCount / aisTotalInfo.aisTotal
  }
  return 0
}

const getProgressObject = (data: any[]) => {
  const arr: any[] = []
  data.forEach((item: any) => {
    if (item.aisTotalInfo) {
      const aisTotalInfo = JSON.parse(item.aisTotalInfo)
      arr.push({
        ...item,
        value: (item.pushCount / aisTotalInfo.aisTotal) * 100,
      })
    }
  })
  return arr
}
</script>

<style scoped lang="scss">
.table {
  margin-top: 8px;

  .channel {
    height: 73px;
    padding: 10px;

    &:first-child {
      border-bottom: 1px solid $borderColor;
    }

    .icon {
      width: 32px;
      height: 16px;
      background-color: #3d3c40;
      border-radius: 24px;
    }
  }

  :deep(.success) {
    .p-progressbar-value {
      background-color: var(--PrimaryColor);
    }
  }

  :deep(.progress) {
    .p-progressbar-value {
      background-color: var(--progress-progress-color);
    }
  }

  :deep(.error) {
    .p-progressbar-value {
      background-color: var(--progress-error-color);
    }
  }

  :deep(.vxe-body--column) {
    border-right: 1px solid var(--vxe-ui-table-border-color);

    &:last-child {
      border-right: none;

      .vxe-cell {
        height: 100%;
        padding: 0;

        & > div {
          height: 100%;
        }
      }
    }

    &:nth-last-child(2) {
      .vxe-cell {
        padding: 0;
      }
    }
  }

  :deep(.vxe-table--body-wrapper) {
    border-bottom: 1px solid $borderColor;
  }

  :deep(.paginator) {
    .p-select {
      border-radius: 12px;
    }

    button {
      border: 1px solid $borderColor;
      border-radius: 12px;
    }

    .p-inputtext {
      width: 40px;
      height: 24px;
      padding: 0 8px;
      margin: 0 10px;
      font-size: 10px;
      text-align: center;
      border: 1px solid $borderColor;
      border-radius: 12px;
    }
  }

  .effectiveness {
    .p-tag {
      padding: 0;
      background-color: transparent;
    }
  }

  :deep(.CXW),
  :deep(.OHX) {
    height: 50%;
    max-height: 50%;
    padding: 12px;
    overflow-y: auto;

    .progress-item {
      padding: 0 38px;
    }
  }

  :deep(.CXW) {
    border-bottom: 1px solid #565656;
  }
}
</style>
