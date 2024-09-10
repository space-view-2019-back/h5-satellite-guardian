<template>
  <div class="tree-select">
    <TreeSelect
      v-model="value"
      :options="filterOptions"
      :placeholder="props.placeholder"
      selectionMode="checkbox"
      :class="props.className"
      @node-select="handleNodeSelect"
      :style="{ width: props.width }"
    >
      <template #header>
        <div class="header" v-if="filter">
          <div class="flex items-center justify-between">
            <div class="relative flex flex-1 items-center">
              <InputText
                type="text"
                placeholder="请输入"
                v-model="filterValue"
              />
              <i class="pi pi-search absolute right-0 mr-2"></i>
            </div>
          </div>
        </div>
      </template>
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
  width?: string
  filter?: boolean
}
const props = withDefaults(defineProps<Props>(), {
  filterKey: 'children',
  options: () => [],
  placeholder: '请选择',
  className: 'w-full md:w-80',
  width: '100%',
  filter: true,
})

const Emits = defineEmits(['change'])

const app = useAppStore()

const value = ref([])
const filterValue = ref('')

const filterOptions = computed(() => {
  if (!filterValue.value) {
    return props.options
  }
  // 递归查找
  const find = (data: any[], list: any[]) => {
    if (data && data[props.filterKey] && data[props.filterKey].length) {
      data[props.filterKey].forEach((item: any) => {
        const isIndex = item.label.includes(filterValue.value)

        if (isIndex) {
          list.push(item)
        }

        if (item[props.filterKey] && item[props.filterKey].length) {
          const __node: any[] = [] // 子数组
          find(item, __node)
          if (__node.length) {
            list.push(__node)
          }
        }
      })
    }
  }

  const newArr: any[] = [] // 新数组

  props.options.forEach((option) => {
    const isIndex = option.label.includes(filterValue.value)
    const __children: any[] = [] // 子数组

    if (isIndex) {
      const data = { ...option }
      find(option, __children)
      data[props.filterKey] = __children
      newArr.push(data)
    } else {
      find(option, __children)

      if (__children.length) {
        const data = { ...option }
        data[props.filterKey] = __children
        newArr.push(data)
      }
    }
  })

  return newArr
})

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
onMounted(() => {
  console.log(props.options, 'options ----')
})

onBeforeUnmount(() => {
  _value.value = []
})
</script>

<style scoped lang="scss">
.header {
  padding: 0 8px;
  margin-top: 16px;

  :deep(.p-inputtext:enabled:focus) {
    border: 0.5px solid #565656;
    outline: var(--p-inputtext-focus-ring-width)
      var(--p-inputtext-focus-ring-style) var(--p-inputtext-focus-ring-color);
    outline-offset: var(--p-inputtext-focus-ring-offset);
    box-shadow: var(--p-inputtext-focus-ring-shadow);
  }

  :deep(input) {
    width: 100%;
    padding: 5px 4px;
    font-family: 'MiSans VF';
    font-size: 10px;
    font-style: normal;
    font-weight: 380;
    color: #e7eff9;
    border: 0.5px solid #565656;
    border-radius: 2px;
  }
}
</style>

<style>
.p-treeselect-empty-message {
  text-align: center;
}
</style>
