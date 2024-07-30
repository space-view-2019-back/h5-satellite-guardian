<template>
  <div class="card flex justify-center">
    <Dialog
      v-model:visible="visible"
      modal
      header="圈次选择"
      :style="{ width: '70%' }"
      pt:root:class="circle-times-dialog"
    >
      <DataTable
        :value="products"
        dataKey="id"
        tableStyle="min-width: 50rem"
        scrollHeight="400px"
        :rowHover="true"
        scrollable
        :virtualScrollerOptions="{ itemSize: 46 }"
      >
        <Column field="id" header="序号" />
        <Column field="name" header="圈次类型">
          <template #body="slotProps">
            <div>{{ slotProps.data.name }}参数 - 1</div>
          </template>
        </Column>
        <Column field="category" header="代号" />
        <Column field="quantity" header="所属卫星" />
        <Column field="quantity" header="遥测接收地面站 " />
        <Column field="quantity" header="指令发送地面站 " />
        <Column field="quantity" header="计划开始时间 " />
        <Column field="quantity" header="计划结束时间 " />
        <Column field="quantity" header="值班人 " />
        <Column field="quantity" header="选择">
          <template #body>
            <div>
              <Tag>选择</Tag>
            </div>
          </template>
        </Column>
      </DataTable>

      <div class="paginator mt-6 flex items-center justify-center">
        <span class="text-xs">共1000条</span>
        <Paginator
          :rows="10"
          :totalRecords="120"
          :rowsPerPageOptions="[10, 20, 30]"
        />
      </div>
    </Dialog>
  </div>
</template>

<script setup>
import Emits from '@/utils/eventbus'
import { ref } from 'vue'

const visible = ref(false)

const products = ref([])

onBeforeMount(() => {
  for (let i = 0; i < 100; i++) {
    const data = {
      id: i + 1,
      code: 'f230fh0g3',
      name: 'Bamboo Watch',
      description: '2023-10-10 09:06:66',
      image: 'bamboo-watch.jpg',
      price: 65,
      category: 'Accessories',
      quantity: 24,
      inventoryStatus: 'INSTOCK',
      rating: 5,
    }
    products.value.push({ ...data })
  }
  // products.value = products.va

  Emits.$on('showSelectCircleTimes', () => {
    visible.value = true
  })
})

onBeforeUnmount(() => {
  Emits.$off('showSelectCircleTimes')
})
</script>

<style lang="scss">
.circle-times-dialog {
  .p-dialog-header {
    .p-dialog-title {
      font-size: 16px;
    }
  }
}
</style>
