<template>
  <div class="tool flex items-center">
    <div class="title mr-2">操作：</div>
    <div class="cart-button mt-0 select-none">
      <i :class="{ error: !TcpValidate }"></i>
      <span>船讯网TCP</span>
    </div>

    <!-- <div class="cart-button mt-0 select-none">
      <svg-icon
        class="ml-1"
        icon-class="statistics"
        size="14px"
        color="#e7eff9"
      />
      <span>推送控制</span>
    </div> -->

    <div class="cart-button mt-0 select-none" @click="showFileUpload">
      <svg-icon
        class="ml-1"
        icon-class="statistics"
        size="14px"
        color="#e7eff9"
      />
      <span>文件上传</span>
    </div>

    <div class="cart-button mt-0 select-none" @click="openMonitorConfig">
      <svg-icon
        class="ml-1"
        icon-class="statistics"
        size="14px"
        color="#e7eff9"
      />
      <span>监控配置</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { validTcpApi } from '@/api/sat-ais-monitor/index'
import SvgIcon from '@/components/SvgIcon/index.vue'
import Bus from '@/utils/eventbus'

const openMonitorConfig = () => {
  Bus.$emit('openMonitorConfig')
}

const TcpValidate = ref(false)
const validTcp = async () => {
  const res = await validTcpApi()
  if (res.status) {
    TcpValidate.value = res.info
  }
}

const showFileUpload = () => {
  Bus.$emit('openFileUpload')
}

let timer: any = 0
onMounted(() => {
  validTcp()
  timer = setInterval(() => {
    validTcp()
  }, 5000)
})

onBeforeUnmount(() => {
  clearInterval(timer)
})
</script>

<style scoped lang="scss">
.tool {
  padding: 4px 12px;
  background-color: #3d3c40;
  border-top-left-radius: $tabRadius;
  border-top-right-radius: $tabRadius;

  .cart-button {
    width: 104px;
    height: 24px;
    padding: 2px 8px;
    margin-right: 12px;
    background-color: #4d4c4f;

    i {
      display: inline-block;
      width: 8px;
      height: 8px;
      margin-right: 2px;
      background-color: var(--PrimaryColor);
      border-radius: 50%;
    }

    .error {
      background-color: #ff7e78;
    }

    span {
      margin-left: 4px;
      font-size: 12px;
      line-height: 16px;
    }
  }
}
</style>
