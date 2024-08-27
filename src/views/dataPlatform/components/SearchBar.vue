<template>
  <Teleport to="body">
    <div
      @click="clickModal"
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
          @focus="isModal = true"
        />
        <svg-icon
          class="absolute left-2"
          icon-class="search-unstyle"
          size="24px"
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
      <div
        v-show="isModal"
        class="flex h-14 flex-wrap items-center gap-3 border-t border-[#565656] bg-[#262626] px-3"
      >
        <Button
          class="py-auto h-6 rounded-2xl border border-[#565656] px-3"
          :class="{
            'bg-[#3a3a3a] text-[#e7eff9]': item.key === 'name',
            'text-[#727272]': item.key !== 'name',
          }"
          v-for="item in buttons"
          :key="item.key"
          :label="item.label"
          unstyled
        />
      </div>
      <div
        v-show="isModal"
        class="rounded-bl-xl rounded-br-xl border-t border-[#565656] bg-[#262626] px-3 pb-3"
      >
        <div class="h-8 leading-8 text-[#727272]">搜索内容</div>
        <div class="flex max-h-40 flex-col gap-1 overflow-y-auto">
          <div
            v-for="item in 12"
            :key="item"
            class="flex h-8 flex-shrink-0 items-center justify-between gap-4 px-1 hover:bg-[#3a3a3a]"
          >
            <svg-icon
              class="-mt-2"
              icon-class="ship"
              size="16px"
              color="#197aff"
            />
            <div class="h-full flex-1">
              <p>ATLANTIC SPIRIT II</p>
              <p class="origin-left scale-90 leading-3 text-[#727272]">
                地翼，MMSI : 538010610
              </p>
            </div>
            <svg-icon class="cursor-pointer" icon-class="target" size="18px" />
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script lang="ts" setup>
const buttons = ref([
  { label: '地点', key: 'address' },
  { label: 'MMSI', key: 'mmsi' },
  { label: '呼号', key: 'callSign' },
  { label: 'IMO', key: 'imo' },
  { label: '船名', key: 'name' },
])
const isModal = ref(false)

const searchValue = ref('')
const clearSearchValue = () => {
  searchValue.value = ''
}

const clickModal = () => {
  isModal.value = false
  searchValue.value = ''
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
