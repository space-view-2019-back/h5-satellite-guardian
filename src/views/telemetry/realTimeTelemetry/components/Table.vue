<template>
  <div class="card mt-3" v-auto-animate>
    <DataTable
      v-model:expandedRows="expandedRows"
      :value="products"
      dataKey="id"
      tableStyle="min-width: 50rem"
      scrollHeight="400px"
      @row-expand="rowExpand"
    >
      <Column expander style="width: 1px" />
      <Column field="code" header="序号" />
      <Column field="name" header="参数代号" />
      <Column field="category" header="参数名" />
      <Column field="quantity" header="源码值" />
      <Column field="quantity" header="工程值" />
      <Column field="quantity" header="操作" />
      <template #expansion="slotProps">
        <div>
          <div :id="slotProps.data.id" style="height: 160px"></div>
        </div>
      </template>
    </DataTable>
  </div>
</template>

<script lang="ts" setup>
import { useAppStore } from '@/store/modules/app'
import Column from 'primevue/column'
import DataTable from 'primevue/datatable'
import { computed, onMounted, ref } from 'vue'

const products = ref([
  {
    id: '1000',
    code: 'f230fh0g3',
    name: 'Bamboo Watch',
    description: 'Product Description',
    image: 'bamboo-watch.jpg',
    price: 65,
    category: 'Accessories',
    quantity: 24,
    inventoryStatus: 'INSTOCK',
    rating: 5,
    orders: [
      {
        id: '1000-0',
        productCode: 'f230fh0g3',
        date: '2020-09-13',
        amount: 65,
        quantity: 1,
        customer: 'David James',
        status: 'PENDING',
      },
    ],
  },
])

const expandedRows = ref({})
const expandAll = () => {
  expandedRows.value = products.value.reduce(
    // @ts-ignore
    (acc, p) => (acc[p.id] = true) && acc,
    {}
  )

  console.log(expandedRows.value, '11111')
}

const rowExpand = (row: any) => {
  console.log(row.data.id)
}

onMounted(() => {
  expandAll()
})
</script>
