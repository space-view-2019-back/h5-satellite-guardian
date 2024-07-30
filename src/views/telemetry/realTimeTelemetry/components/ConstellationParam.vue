<template>
  <div>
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
            <label for="ingredient1" class="ml-2 flex items-center">
              全选按钮
            </label>
          </div>
          <div class="flex flex-wrap items-center" v-auto-animate>
            <div
              v-for="(item, index) in props.checkboxList"
              :key="index"
              class="m-1 ml-0 mr-6 flex w-48"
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

<script setup lang="ts">
import { useRealTimeTelemetryStore } from '@/store/modules/realTimeTelemetry'

type PropsType = {
  checkboxList: { label: string; value: string; check: boolean }[]
  setCheckAll: (check: boolean) => void
}

const props = withDefaults(defineProps<PropsType>(), {
  checkboxList: () => [{ label: '', check: false, value: '' }],
})

const RTTStore = useRealTimeTelemetryStore()
const checkAll = ref(RTTStore.checkAll)

watch([() => checkAll.value], () => {
  props.setCheckAll(checkAll.value)
  RTTStore.setCheckAll(checkAll.value)
})

watch([() => RTTStore.checkAll], () => {
  checkAll.value = RTTStore.checkAll
})

const getCheckItemsId = (checkItems: PropsType['checkboxList']) => {
  checkItems.forEach((item) => {
    RTTStore.setPackNodes(item.label, RTTStore.satelliteParam[item.label])
  })
}

watch(
  [() => props.checkboxList],
  () => {
    const checkItems = props.checkboxList.filter((i) => i.check)
    if (!checkItems.length) {
      return
    }
    getCheckItemsId(checkItems)
  },
  { deep: true }
)
</script>

<style scoped lang="scss"></style>
