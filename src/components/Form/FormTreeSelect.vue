<template>
  <div class="tree-select">
    <TreeSelect
      v-model="value"
      :options="props.options"
      :placeholder="props.placeholder"
      selectionMode="checkbox"
      :class="props.className"
      @node-select="handleNodeSelect"
      :dropdownicon="{
        class: 'pi pi-sort-down-fill',
      }"
    >
      <template #dropdownicon>
        <div>
          <i class="pi pi-sort-down-fill"></i>
        </div>
      </template>
    </TreeSelect>
  </div>
</template>

<script setup lang="ts">
/**
 * 数据量大慎用
 */
import { useAppStore } from '@/store'

type Props = {
  filterKey?: string
  options: any[]
  placeholder?: string
  className?: string
}
const props = withDefaults(defineProps<Props>(), {
  filterKey: 'children',
  options: () => [],
  placeholder: '请选择卫星',
  className: 'w-full md:w-80',
})

const Emits = defineEmits(['change'])

const app = useAppStore()

const value = ref([])
watch([() => value.value], () => {
  nextTick(() => {
    const _data = Object.keys(value.value)
      .filter((key) => key.indexOf('@') > -1)
      .map((i) => ({ label: i.split('@')[0], key: i.split('@')[1] }))
    Emits('change', _data)
  })
})

const _value = ref<string[]>([])
const handleNodeSelect = (node: any) => {
  // 如果包含字段则添加到过滤
  if (node[props.filterKey]) {
    _value.value.push(node.key)
  }
}

onBeforeUnmount(() => {
  _value.value = []
})
</script>

<style scoped lang="scss"></style>
