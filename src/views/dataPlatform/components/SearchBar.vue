<template>
  <Teleport to="body">
    <div
      @click="clearAll"
      v-if="isModal"
      class="absolute left-0 top-0 z-[9999] h-screen w-screen bg-black/60 backdrop-blur-sm"
    ></div>

    <div class="search-bar">
      <div class="relative flex items-center">
        <InputText
          type="text"
          class="h-8 w-full"
          :class="{ 'active-input': isModal }"
          placeholder="请输入搜索内容"
          v-model="searchValue"
          @update:model-value="handleChange"
          @focus="isModal = true"
        />
        <svg-icon
          class="absolute left-2"
          icon-class="search-2"
          size="12px"
          color="#fff"
        />
        <Button
          @click="clearSearchValue"
          v-show="searchValue.length > 0"
          icon="pi pi-times"
          text
          rounded
          class="close-button"
        />
      </div>
      <div v-if="isModal">
        <div
          class="flex h-14 flex-wrap items-center gap-3 border-t border-[#565656] bg-[#262626] px-3"
        >
          <Button
            class="py-auto h-6 rounded-2xl border border-[#565656] px-3"
            :class="{
              'bg-[#3a3a3a] text-[#e7eff9]': item.key === currentButtonType,
              'cursor-not-allowed text-[#727272]':
                item.key !== currentButtonType,
            }"
            v-for="item in buttons"
            :key="item.key"
            :label="item.label"
            unstyled
          />
        </div>
        <div
          class="rounded-bl-xl rounded-br-xl border-t border-[#565656] bg-[#262626] px-3 pb-3"
        >
          <div class="h-8 leading-8 text-[#727272]">搜索内容</div>
          <div class="flex max-h-52 flex-col gap-1 overflow-y-auto">
            <div
              v-for="(item, index) in items"
              :key="index"
              class="flex h-9 flex-shrink-0 items-center justify-between gap-4 px-1 hover:bg-[#3a3a3a]"
            >
              <svg-icon
                class="-mt-2"
                icon-class="ship"
                size="16px"
                :color="getShipTypeColor(item.shipType)"
              />
              <div class="h-full flex-1">
                <p>{{ item.desc || '未知' }}</p>
                <p class="origin-left scale-90 leading-3 text-[#727272]">
                  {{ idShipLabelMap[item.shipType] || '未知类型' }}，MMSI :
                  {{ item.mmsi }}
                </p>
              </div>
              <svg-icon
                @click="activeShip(item)"
                class="cursor-pointer"
                icon-class="target"
                size="18px"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script lang="ts" setup>
import AisAPI from '@/api/sat-ais-handle/AisAPI'
import { SearchResult } from '@/api/sat-ais-handle/types'
import MapUtil from '@/utils/mapUtil'
import ToastUtil from '@/utils/toastUtil'
import { debounce } from 'lodash-es'

import { useShipTypes } from '../hooks/useShipTypes'

const { idShipLabelMap, getShipTypeColor } = useShipTypes()

const currentButtonType = ref('mmsi')
const buttons = ref([
  { label: '地点', key: 'address' },
  { label: 'MMSI', key: 'mmsi' },
  { label: '呼号', key: 'callSign' },
  { label: 'IMO', key: 'imo' },
  { label: '船名', key: 'name' },
])

const items = ref<SearchResult[]>([])
const isModal = ref(false)

const searchValue = ref('')
const clearSearchValue = () => {
  searchValue.value = ''
  items.value = []
}

const clearAll = () => {
  isModal.value = false
  searchValue.value = ''
  items.value = []
}

/**
 * 搜索框内容变化
 */
const handleChange = debounce(async (value: string | undefined) => {
  if (!value) {
    items.value = []
    return
  }
  try {
    const { status, info } = await AisAPI.queryShip(value)
    if (status) {
      items.value = info
    }
  } catch (error) {
    items.value = []
  }
}, 300)

/**
 * 定位到船
 */
const getShipinfoLoading = ref(false)
const activeShip = async (item: SearchResult) => {
  if (!item.mmsi) {
    ToastUtil.error('船只详情获取失败')
    return
  }
  try {
    getShipinfoLoading.value = false
    const { status, info } = await AisAPI.shipInfo(item.mmsi)
    if (status) {
      MapUtil.instance().addSingleShip(info)
      clearAll()
    }
  } finally {
    getShipinfoLoading.value = false
  }
}
</script>

<style lang="scss" scoped>
.search-bar {
  position: absolute;
  top: 16px;
  left: 50%;
  z-index: 10000;
  width: max(25%, 200px);
  pointer-events: auto; /* 确保可以点击 */
  transform: translateX(-50%);

  .p-inputtext {
    position: relative;
    padding-left: 36px;
    border-width: 0 !important;
    border-radius: 12px;
  }

  .active-input {
    border-bottom-right-radius: 0;
    border-bottom-left-radius: 0;
  }

  .close-button {
    position: absolute;
    right: 4px;
    color: #fff !important;
    background-color: unset !important;
  }
}
</style>
