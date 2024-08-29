<template>
  <div class="table">
    <vxe-table
      :row-config="{
        height: 146,
      }"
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
      <vxe-column field="age" title="文件大小">
        <template #default="{ row }">
          <div>
            <div>{{ getSize(row.fileSize) }}</div>
          </div>
        </template>
      </vxe-column>
      <vxe-column field="age" title="文件有效性">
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
      <vxe-column field="age" title="数据详情">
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
      <vxe-column field="age" title="推送状态">
        <template #default>
          <div class="">
            <div class="Progress">
              <!-- <div class="success">
                <div>
                  <ProgressBar :value="value" :showValue="false"></ProgressBar>
                </div>
                <div class="flex justify-between">
                  <span class="text-10 flex-1">推送成功</span>
                  <span class="text-10">{{ value }}%</span>
                </div>
              </div>
              <div class="progress">
                <ProgressBar :value="value" :showValue="false"></ProgressBar>
                <div class="">推送中</div>
              </div>
              <div class="error">
                <ProgressBar :value="value" :showValue="false"></ProgressBar>
                <div class="">推送失败</div>
              </div> -->
            </div>
            <div class="Progress"></div>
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
        :rows="10"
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
  }
  if (query.satelliteId) {
    _data.satelliteIds = query.satelliteId.map((i: any) => i.key)
  }
  const res = await aisFileListApi(_data)
  tableData.value = res.info.records
  total.value = res.info.total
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

const getSize = (size: number | string) => {
  if (size == '0') {
    return '0m'
  }
  return (Number(size) / 1024 / 1024).toFixed(2) + 'm'
}

// paginator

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
    margin-top: 4px;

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
        padding: 0;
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
}
</style>
