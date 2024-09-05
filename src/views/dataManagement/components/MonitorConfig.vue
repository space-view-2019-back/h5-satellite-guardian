<template>
  <div>
    <Dialog
      v-model:visible="visible"
      modal
      header="监控配置"
      :style="{ width: '695px' }"
      :class="{ 'vxe-loading': loading }"
      :showHeader="false"
      class="monitor-config"
    >
      <div class="body">
        <div class="header">
          <div class="label flex items-center">
            监控配置
            <span v-if="pushList && pushList.length" class="flex items-center">
              {{ pushList.length }}
            </span>
          </div>
          <div class="close cursor-pointer" @click="visible = false">
            <svg-icon icon-class="cancel" size="20px" color="#8e8e8e" />
          </div>
        </div>
        <!-- 新增节点 -->
        <div class="node-list flex flex-wrap">
          <div
            class="node-item flex"
            v-for="(item, index) in pushList"
            :key="index"
          >
            <MonitorItem
              :data="item"
              @save="updateList"
              @remove="removeItem"
              :index="index"
            />
          </div>
        </div>

        <div
          class="plus absolute flex cursor-pointer items-center justify-center"
          @click="addItem"
        >
          <svg-icon icon-class="plus" size="16px" color="#e7eff9" />
        </div>
      </div>
    </Dialog>
  </div>
</template>

<script setup lang="ts">
import {
  getPushConfigApi,
  savePushConfigApi,
  validTcpApi,
} from '@/api/sat-ais-monitor/index'
import SvgIcon from '@/components/SvgIcon/index.vue'
import Bus from '@/utils/eventbus'
import ToastUtil from '@/utils/toastUtil'

import MonitorItem from './MonitorItem.vue'

const visible = ref(false)

onMounted(() => {
  // 接受查询参数
  Bus.$on('openMonitorConfig', (query: any) => {
    console.log(query, 'query')
    visible.value = true
    getPushConfig()
  })
})
onBeforeUnmount(() => {
  Bus.$off('openMonitorConfig')
})

const pushList = ref<any>()
// 原始数据
const getPushConfig = async () => {
  const res = await getPushConfigApi()
  console.log('🚀 ~ getPushConfig ~ res:', res)
  pushList.value = res.info.detailConfigList.map((i: any) => ({
    ...i,
    showType: 'view',
  }))
}

const addItem = () => {
  const newItem = {
    satelliteId: '',
    satName: '',
    day: 1,
    count: 1,
    enable: true,
    showType: 'add',
  }
  pushList.value.push(newItem)
}

/**
 * 保存数据
 */
const loading = ref(false)
const save = async (type: 'save' | 'remove' = 'save') => {
  loading.value = true
  const _data = pushList.value.filter((i: any) => i.showType == 'view')
  try {
    const res = await savePushConfigApi({ detailConfigList: _data })
    if (res.status) {
      if (type == 'save') {
        ToastUtil.success('保存成功')
      } else {
        ToastUtil.success('删除成功')
      }
    }
  } catch (error) {}
  loading.value = false
}

const updateList = async ({ data, index }: { data: any; index: number }) => {
  // 通过索引替换原始数据
  pushList.value[index] = data
  save()
}

/**
 * 删除数据
 */
const removeItem = (index: number) => {
  pushList.value.splice(index, 1)
  save('remove')
}
</script>

<style scoped lang="scss">
.body {
  height: 536px;
  padding-bottom: 20px;
  user-select: none;
  background-color: #29282d;
  border-radius: $tabRadius;

  .node-item:nth-child(3n + 3) {
    .monitor-item {
      margin-right: 0 !important;
    }
  }

  .node-list {
    height: 500px;
    overflow: auto;
  }
}

.cart {
  width: 200px;
  height: 143px;
  padding: 12px;
  border: 1px solid $borderColor;
  border-radius: $tabRadius;

  .herder {
    height: 32px;
    line-height: 32px;
  }

  .cunt {
    height: 22px;
    line-height: 22px;
  }

  .status {
    height: 25px;
    line-height: 25px;

    .status-btn {
      display: inline-block;
      padding: 2px 6px;
      line-height: 13px;
      color: #a9dfd8;
      background-color: #383e42;
      border: 1px solid #a9dfd8;
      border-radius: 4px;
    }
  }

  .line {
    width: 100%;
    height: 1px;
    margin-top: 8px;
    box-shadow:
      0 4px 4px 0 rgb(0 0 0 / 25%),
      0 -0.5px 0.7px 0 #130d0d;
  }

  .footer {
    height: 24px;
    margin-top: 8px;
    line-height: 24px;
  }
}

.plus {
  right: 26px;
  bottom: 20px;
  width: 32px;
  height: 32px;
  background-color: #232227;
  border-radius: 50%;
}
</style>

<style lang="scss">
.monitor-config {
  position: relative;

  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px;
    padding-right: 0;
    padding-left: 0;

    .label {
      font-size: 14px;

      span {
        padding: 1px 4px;
        margin-left: 8px;
        text-align: center;
        background: rgb(140 140 141 / 20%);
        border-radius: 2px;
        transform: translateY(-1px);
      }
    }
  }

  .p-dialog-content {
    padding: 16px;
    padding-top: 0;
    border-radius: $tabRadius;
  }
}
</style>
