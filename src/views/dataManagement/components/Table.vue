<template>
  <div class="table">
    <vxe-table
      :row-config="{
        height: 164,
      }"
      :class="{ 'vxe-loading': tableLoading }"
      show-overflow
      :data="tableData"
      :loading="tableLoading"
      align="center"
      :height="tableHeight"
      :scroll-y="{ enabled: true, gt: 0 }"
      :style="{ width: props.width - 25 + 'px' }"
      header-row-class-name="data-management-table-header"
    >
      <vxe-column type="seq" width="70" />
      <vxe-column field="fileName" title="文件名" />
      <vxe-column field="sateName" title="所属星" width="140">
        <template #default="{ row }">
          <div>
            <div class="constellation-name">{{ row.constellation }}</div>
            <div>{{ row.sateName }}</div>
          </div>
        </template>
      </vxe-column>
      <vxe-column field="fileSize" title="文件大小" width="100">
        <template #default="{ row }">
          <div>
            <div>{{ getSize(row.fileSize) }}</div>
          </div>
        </template>
      </vxe-column>
      <vxe-column field="success" title="文件有效性" width="100">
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
      <vxe-column field="createTime" title="创建时间" width="160" />
      <vxe-column field="sourceType" title="文件来源" width="100">
        <template #default="{ row }">
          <div>
            {{ getSourceTypeLabel(row.sourceType) }}
          </div>
        </template>
      </vxe-column>
      <vxe-column field="info" title="数据详情" width="100">
        <template #default="{ row }">
          <div>
            <div v-if="row.valid">
              <div
                class="bg-background flex select-none items-center justify-center"
                @click="showDataInfo(row)"
              >
                <h1
                  class="cursor-pointer border-b text-xs"
                  style="color: #28aef3; border-color: #28aef3"
                >
                  数据详情
                </h1>
              </div>
            </div>
            <div v-else>-</div>
          </div>
        </template>
      </vxe-column>
      <vxe-column field="sourceType2" title="推送渠道" width="140">
        <template #default="{ row }">
          <div class="select-none">
            <div class="channel flex items-center justify-center">
              <span>船讯网</span>
              <span
                class="icon ml-2 flex cursor-pointer items-center justify-center"
                v-if="row.valid"
                @click="pushRowAis(row, '1')"
              >
                <svg-icon icon-class="repeat" size="10px" color="#e7eff9" />
              </span>
            </div>
            <div class="channel flex items-center justify-center">
              <span>欧海星</span>
              <span
                class="icon ml-2 flex cursor-pointer items-center justify-center"
                v-if="row.valid"
                @click="pushRowAis(row, '2')"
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
                  <div
                    @mouseenter="showProgress($event, item)"
                    @mouseleave="hideProgress"
                  >
                    <div>
                      <ProgressBar :value="item.value" :showValue="false" />
                    </div>
                    <div class="flex justify-between">
                      <span class="text-10 text flex">
                        {{ item.pushTime }}
                        <span
                          class="flex cursor-pointer items-center justify-center"
                          @click="getDownloadUrl(item)"
                        >
                          <svg-icon
                            class="ml-1"
                            icon-class="down"
                            size="11px"
                            color="#e7eff9"
                          />
                        </span>
                      </span>
                      <span class="text-10">{{ item.value }}%</span>
                    </div>
                  </div>
                </div>
                <div class="progress-item progress" v-if="item.pushStatus == 1">
                  <div
                    @mouseenter="showProgress($event, item)"
                    @mouseleave="hideProgress"
                  >
                    <ProgressBar :value="item.value" :showValue="false" />
                    <div class="flex justify-between">
                      <span class="text-10 text">
                        {{ item.pushTime }}
                        <span
                          class="cursor-pointer"
                          @click="getDownloadUrl(item)"
                        >
                          <svg-icon
                            class="ml-1"
                            icon-class="down"
                            size="11px"
                            color="#e7eff9"
                          />
                        </span>
                      </span>
                      <span class="text-10">{{ item.value }}%</span>
                    </div>
                  </div>
                </div>
                <div class="error progress-item" v-if="item.pushStatus == 3">
                  <div
                    @mouseenter="showProgress($event, item)"
                    @mouseleave="hideProgress"
                  >
                    <ProgressBar :value="item.value" :showValue="false" />
                    <div class="flex justify-between">
                      <span class="text-10 text flex">
                        {{ item.pushTime }}
                        <span class="flex items-center justify-center">
                          <svg-icon
                            class="ml-1 cursor-pointer"
                            icon-class="down"
                            size="11px"
                            color="#e7eff9"
                            @click="getDownloadUrl(item)"
                          />

                          <svg-icon
                            class="ml-1 cursor-pointer"
                            icon-class="repeat-file"
                            size="22px"
                            color="#e7eff9"
                            @click="pushItemAis(item, '1')"
                          />
                        </span>
                      </span>
                      <span class="text-10">{{ item.value }}%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="OHX">
              <div v-for="(item, j) in row.OHXProgress" :key="j">
                <div class="success progress-item" v-if="item.pushStatus == 2">
                  <div>
                    <ProgressBar :value="item.value" :showValue="false" />
                  </div>
                  <div class="flex justify-between">
                    <span class="text-10 text">
                      {{ item.pushTime }}
                      <span
                        class="cursor-pointer"
                        @click="getDownloadUrl(item)"
                      >
                        <svg-icon
                          class="ml-1"
                          icon-class="down"
                          size="11px"
                          color="#e7eff9"
                        />
                      </span>
                    </span>
                    <span class="text-10">{{ item.value }}%</span>
                  </div>
                </div>
                <div class="progress-item progress" v-if="item.pushStatus == 1">
                  <ProgressBar :value="item.value" :showValue="false" />
                  <div class="flex justify-between">
                    <span class="text-10 text">
                      {{ item.pushTime }}
                      <span
                        class="cursor-pointer"
                        @click="getDownloadUrl(item)"
                      >
                        <svg-icon
                          class="ml-1"
                          icon-class="down"
                          size="11px"
                          color="#e7eff9"
                        />
                      </span>
                    </span>
                    <span class="text-10">{{ item.value }}%</span>
                  </div>
                </div>
                <div class="error progress-item" v-if="item.pushStatus == 3">
                  <ProgressBar :value="item.value" :showValue="false" />
                  <div class="flex justify-between">
                    <span class="text-10 text flex">
                      {{ item.pushTime }}
                      <span class="flex items-center justify-center">
                        <svg-icon
                          class="ml-1 cursor-pointer"
                          icon-class="down"
                          size="11px"
                          color="#e7eff9"
                          @click="getDownloadUrl(item)"
                        />
                        <svg-icon
                          class="ml-1 cursor-pointer"
                          icon-class="repeat-file"
                          size="22px"
                          color="#e7eff9"
                          @click="pushItemAis(item, '2')"
                        />
                      </span>
                    </span>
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
            'RowsPerPageDropdown FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink ',
        }"
        @page="onPageChange"
      />
      <span>前往</span>
      <InputText type="text" v-model="current" @keyup.enter="changePage" />
      <span>页</span>
    </div>

    <!-- 数据详情弹窗 -->
    <DataInfo />

    <!-- 推送详情 -->
    <Popover ref="op" class="progress-popover">
      <div
        class="progress-info"
        @mouseenter="clearTimer"
        @mouseleave="hideProgress"
      >
        <div class="title">
          <span class="text-sm">船讯网</span>
          <span class="time text-xs">
            {{ progressInfo.startTime }} - {{ progressInfo.endTime }}
          </span>
        </div>
        <div class="body">
          <div v-for="(item, j) in progressInfo.data" :key="j">
            <div class="progress-item">
              <div class="type-name">
                <span>
                  {{ item.title }}
                </span>
                <span class="text-10 progress">
                  ({{ item.cunt }}/{{ item.total }})
                </span>
              </div>
              <div class="relative flex items-center">
                <ProgressBar
                  :value="item.value"
                  :showValue="false"
                  class="w-9/10"
                />
                <span class="text-10 progress ml-3">{{ item.value }}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Popover>
  </div>
</template>

<script setup lang="ts">
import {
  aisFileListApi,
  getDownloadUrlApi,
  pushAisApi,
} from '@/api/sat-ais-monitor/index'
import SvgIcon from '@/components/SvgIcon/index.vue'
import Bus from '@/utils/eventbus'
import { urlDownload } from '@/utils/globalFunction'
import ToastUtil from '@/utils/toastUtil'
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
    startTime: query.start,
    endTime: query.end,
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
  tableData.value = res.info.records.map((i: any, index: number) => {
    const [constellation, sateName] = i.sateName.split('@')
    i.constellation = constellation
    i.sateName = sateName

    const keys = Object.keys(i.aisPushChannelMap)
    i.CXWProgress = []
    i.OHXProgress = []
    if (keys.length) {
      keys.forEach((key) => {
        // 船讯网
        if (key == '1') {
          i.CXWProgress = getProgressObject(i.aisPushChannelMap[key])
        }
        // 欧海星
        if (key == '2') {
          i.OHXProgress = getOHXProgressValue(i.aisPushChannelMap[key])
        }
      })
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
const changePage = (val: any) => {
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
  tableHeight.value = main - search - 8 - 90
}

// 打开数据详情
const showDataInfo = (row: any) => {
  Bus.$emit('openDataInfo', row)
}

//
const getOHXProgressValue = (data: any) => {
  const arr: any[] = []
  data.forEach((item: any) => {
    if (item.pushStatus) {
      arr.push({
        ...item,
        value: 100, // 进度永远是100%
      })
    }
  })
  return arr
}

const getProgressObject = (data: any[]) => {
  const arr: any[] = []
  data.forEach((item: any) => {
    if (item.aisTotalInfo) {
      const aisTotalInfo = JSON.parse(item.aisTotalInfo)
      let _value = (item.pushCount / aisTotalInfo.aisTotal) * 100
      if (isNaN(_value)) {
        _value = 0
      }

      arr.push({
        ...item,
        value: _value,
      })
    }
  })
  return arr
}

/**
 * 获取下载地址
 */
const getDownloadUrl = async (row: any) => {
  const res = await getDownloadUrlApi(row.id)
  if (res.status) {
    urlDownload(res.info, row.pushObsPath)
  }
}

/**
 * 重推行
 */
const pushRowAis = async (row: any, index: '1' | '2') => {
  const res = await pushAisApi({
    dataId: row.id,
    pushChannel: index,
    resetPush: true,
  })
  if (res.status) {
    ToastUtil.success('重推成功')
    getAisFileLis()
  }
}

/**
 * 重推单个文件
 */
const pushItemAis = async (row: any, index: '1' | '2') => {
  const res = await pushAisApi({
    dataId: row.id,
    resetPush: false,
    pushChannel: index,
  })
  if (res.status) {
    ToastUtil.success('推送成功')
    getAisFileLis()
  }
}

const op = ref()
type progressInfo = {
  startTime: string
  endTime: string
  data: {
    title: string
    total: number
    cunt: number
    value: number
  }[]
}
const progressInfo = ref<progressInfo>({
  startTime: '',
  endTime: '',
  data: [],
})
const showProgress = (event: MouseEvent, data: any) => {
  op.value.hide(event)
  clearTimeout(hideTimer)
  nextTick(() => {
    const aisTotalInfo = JSON.parse(data.aisTotalInfo)
    const pushDetail = JSON.parse(data.pushDetail)

    if (aisTotalInfo?.msgTotalMap) {
      progressInfo.value.startTime = aisTotalInfo.startTime
      progressInfo.value.endTime = aisTotalInfo.endTime
      // @ts-ignore
      progressInfo.value.data = Object.keys(aisTotalInfo.msgTotalMap).map(
        (key) => {
          let _value = (pushDetail[key] / aisTotalInfo.msgTotalMap[key]) * 100
          if (isNaN(_value)) {
            _value = 0
          }
          return {
            title: `类型${key}`,
            total: aisTotalInfo.msgTotalMap[key],
            cunt: pushDetail[key],
            value: _value,
          }
        }
      )
    }
    op.value.toggle(event)
  })
}

let hideTimer: any
const hideProgress = (event: MouseEvent) => {
  // op.value.hide(event)
  hideTimer = setTimeout(() => {
    op.value.hide(event)
  }, 1500)
}
const clearTimer = () => {
  clearTimeout(hideTimer)
}
</script>

<style scoped lang="scss">
.table {
  :deep(.data-management-table-header) {
    th {
      padding-top: 9px;
      padding-bottom: 9px;
    }
  }

  .channel {
    height: 73px;
    padding: 10px;

    &:first-child {
      border-bottom: 1px solid var(--vxe-ui-table-border-color);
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

    .text {
      color: var(--PrimaryColor);
    }
  }

  :deep(.progress) {
    .p-progressbar-value {
      background-color: var(--progress-progress-color);
    }

    .text {
      color: var(--progress-progress-color);
    }
  }

  :deep(.error) {
    .p-progressbar-value {
      background-color: var(--progress-error-color);
    }

    .text {
      color: var(--progress-error-color);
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
      padding: 0;
    }
  }

  :deep(.CXW) {
    border-bottom: 1px solid var(--vxe-ui-table-border-color);
  }
}
</style>

<style lang="scss">
.constellation-name {
  display: inline-block;
  padding: 2px 6px;
  font-size: 10px;
  line-height: 13px;
  color: #a9dfd8;
  background-color: #383e42;
  border: 1px solid #a9dfd8;
  border-radius: 4px;
}

.progress-popover {
  border-radius: 12px !important;

  &::after {
    right: 20px;
    left: auto !important;
  }

  &::before {
    right: 18px;
    left: auto !important;
  }

  .progress-info {
    padding: 0 24px;

    .title {
      margin-bottom: 8px;

      .time {
        margin-left: 5px;
        color: #b8c0cc;
      }
    }

    .body {
      max-height: 200px;
      padding: 8px 0;
      overflow-y: auto;

      .progress-item {
        margin-bottom: 5px;

        .type-name {
          margin-bottom: 5px;

          .progress {
            top: 0;
            color: #8e8e8e;
          }
        }
      }
    }

    .p-progressbar-value {
      background-color: var(--PrimaryColor);
    }
  }
}
</style>
