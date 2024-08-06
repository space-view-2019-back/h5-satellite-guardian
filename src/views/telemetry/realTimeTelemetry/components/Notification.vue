<template>
  <div
    class="notification absolute right-1/2 flex translate-x-2/4 items-center"
    :class="{ showNotification: show }"
  >
    <img src="@/assets/icons/satellite-solid.svg" alt="" class="mr-2.5" />
    <span class="flex-1 whitespace-nowrap text-xs">
      海南一号02星 正在过境圈次为 MV04_2310301016
    </span>

    <div class="cart-button later mr-4 mt-0 select-none px-3">
      <span class="whitespace-nowrap px-3 text-xs font-normal">稍后</span>
    </div>
    <div class="immediately cart-button mt-0 select-none px-3">
      <span class="whitespace-nowrap text-xs font-normal">立即更换圈次</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import Bus from '@/utils/eventbus'

const show = ref(false)

onMounted(() => {
  Bus.$on('showNotification', () => {
    show.value = true
  })
})
</script>

<style scoped lang="scss">
.notification {
  bottom: 40px;
  width: 0;
  height: 70px;
  overflow: hidden;
  backdrop-filter: blur(10px);
  border-radius: 48px;
  opacity: 0;
  transition: all 0.5s;

  .later {
    color: #a9dfd8;
    background: #3e393a;
  }

  .immediately {
    color: #29282d;
    background: #a9dfd8;
  }
}

.showNotification {
  width: 60%;
  padding: 0 36px;
  border: 1px solid #565656;
  opacity: 1;
  transition: all 0.5s;
}
</style>
