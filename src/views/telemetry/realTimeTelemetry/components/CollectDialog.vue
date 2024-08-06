<template>
  <div>
    <Dialog
      v-model:visible="visible"
      modal
      header="收藏"
      :style="{ width: '40%' }"
      pt:root:class="collect-dialog"
    >
      <div class="from p-3 px-10">
        <div class="from-item flex items-center">
          <div class="label mr-6 text-xs">收藏组</div>
          <CustomSelect :options="options" v-model="collect" />
          <Button
            label="新增分组"
            class="ml-4"
            severity="success"
            @click="showAddGrouping"
          />
        </div>

        <div class="footer mt-10 flex justify-end">
          <Button
            label="取消"
            class="mr-2"
            severity="secondary"
            @click="clone"
          />
          <Button label="确认" severity="info" @click="submit" />
        </div>
      </div>
    </Dialog>

    <Dialog
      v-model:visible="showGrouping"
      modal
      header="新增收藏组"
      :style="{ width: '40%' }"
      pt:root:class="collect-dialog"
    >
      <div>
        <InputText type="text" class="w-full" v-model="newGrouping" />
        <div class="footer mt-10 flex justify-end">
          <Button
            label="取消"
            class="mr-2"
            severity="secondary"
            @click="showGrouping = false"
          />
          <Button
            label="确认"
            severity="info"
            @click="addGrouping"
            :loading="addGroupingLoading"
          />
        </div>
      </div>
    </Dialog>
  </div>
</template>

<script setup lang="ts">
import {
  querySubscribeGroup,
  querySubscribeParamGroup,
  saveOrUpdateGroup,
} from '@/api/sat-telemetry/TelemetryFrameModel'
import CustomSelect from '@/components/CustomSelect/index.vue'
import { useAppStore } from '@/store/modules/app'
import { useRealTimeTelemetryStore } from '@/store/modules/realTimeTelemetry'
import Emits from '@/utils/eventbus'
import { getUUID } from '@/utils/globalFunction'
import { ref } from 'vue'

const app = useAppStore()
const RTTStore = useRealTimeTelemetryStore()

const collect = ref()
const visible = ref(false)
watch([() => visible.value], () => {
  collect.value = ''
})

const options = ref<{ id: string; label: string }[]>([])

const _data = ref()
onBeforeMount(() => {
  Emits.$on('showCollectDialog', (data: any) => {
    visible.value = true
    _data.value = data
    getSubscribeParamGroup()
  })
})

/**
 * 获取可选参数
 */
const getSubscribeParamGroup = async () => {
  if (!app.satellite?.id) return
  const res = await querySubscribeGroup({
    satelliteId: app.satellite.id,
    paramId: _data.value.id,
  })
  if (app.satellite?.id) {
    options.value = res.info.map((i) => ({
      id: i.id,
      label: i.groupName,
    }))
  }
}

const clone = () => {
  visible.value = false
}

onBeforeUnmount(() => {
  Emits.$off('showCollectDialog')
})
// 设置分组
const saveLoading = ref(false)
const submit = async () => {
  if (!collect.value?.id) {
    return
  }
  saveLoading.value = true
  const data = {
    groupInfo: [{ groupName: collect.value.label, id: collect.value?.id }],
    paramId: _data.value.id,
    satelliteId: app.satellite?.id,
    id: [collect.value?.id],
  }
  // @ts-ignore
  const res = await saveOrUpdateGroup(data)
  if (res.status) {
    getQuerySubscribeParamGroup()
    clone()
  }
  saveLoading.value = false
}

// 获取已经设置的分组
const getQuerySubscribeParamGroup = async () => {
  if (!app.satellite?.id) {
    return
  }
  const res = await querySubscribeParamGroup()
  console.log(res, 'res')
  RTTStore.setCurveGroup(res.info)
}

/**
 * 新增分组
 */
const showGrouping = ref(false)
const newGrouping = ref('')
const addGroupingLoading = ref(false)
const showAddGrouping = () => {
  showGrouping.value = true
}
// 添加新收藏组
const addGrouping = async () => {
  if (!newGrouping.value.trim()) {
    return
  }
  addGroupingLoading.value = true
  const data = {
    groupInfo: [{ groupName: newGrouping.value }],
    paramId: _data.value.id,
    satelliteId: app.satellite?.id,
    id: [getUUID()],
  }
  // @ts-ignore
  const res = await saveOrUpdateGroup(data)
  if (res.status) {
    showGrouping.value = false
    getSubscribeParamGroup()
  }
  collect.value = ''
  addGroupingLoading.value = false
}
</script>

<style scoped lang="scss">
.collect-dialog {
  .p-dialog-header {
    .p-dialog-title {
      font-size: 16px;
    }
  }
}
</style>
