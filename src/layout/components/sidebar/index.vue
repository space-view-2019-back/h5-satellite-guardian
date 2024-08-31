<script setup lang="ts">
import SvgIcon from '@/components/SvgIcon/index.vue'
import { useAppStore, useThemeStore, useUserStore } from '@/store'
import { onMounted, ref } from 'vue'

import PanelMenu from './PanelMenu.vue'

const isExpand = ref(false)
let time = -1
let expandTimer: any = 0
const app = useAppStore()
const themeStore = useThemeStore()

// 循环获取宽度
const deepGetWidth = () => {
  const width = document.getElementById('main-sidebar')?.clientWidth || 0
  app.sidebarWidth = width
  if (time + 500 < new Date().getTime()) {
    cancelAnimationFrame(expandTimer)
    return
  }
  expandTimer = requestAnimationFrame(deepGetWidth)
}
onMounted(() => {
  // 获取当前时间
  time = new Date().getTime()
  cancelAnimationFrame(expandTimer)
  // 启动动画
  expandTimer = requestAnimationFrame(deepGetWidth)
})

/**
 * 移入
 */
const handleMouseEnter = () => {
  if (isPeg.value) {
    isExpand.value = true
    return
  }
  isExpand.value = true

  // 获取当前时间
  time = new Date().getTime()
  cancelAnimationFrame(expandTimer)
  // 启动动画
  expandTimer = requestAnimationFrame(deepGetWidth)
}

/**
 * 移除
 */
const handleMouseLeave = () => {
  if (isPeg.value) {
    isExpand.value = true
    return
  }
  // 获取当前时间
  time = new Date().getTime()
  cancelAnimationFrame(expandTimer)
  // 启动动画
  expandTimer = requestAnimationFrame(deepGetWidth)
  isExpand.value = false
}

const isPeg = ref(false)
const peg = () => {
  isPeg.value = !isPeg.value
}

// const visible = ref(false)
const userStore = useUserStore()
const router = useRouter()
const route = useRoute()

const logout = () => {
  userStore.logout().then(() => {
    router.push(`/login?redirect=${route.fullPath}`)
  })
}

const goPage = (item: SidebarItem) => {
  if (item.disabled) {
    return
  }
  router.push(item.path)
}

interface SidebarItem {
  name: string
  icon: string
  path: string
  isDataPlatform: boolean
  disabled: boolean
}

const others: Ref<SidebarItem[]> = computed(() => {
  return [
    {
      name: 'AIS数据平台',
      icon: 'boat',
      path: '/dataPlatform',
      isDataPlatform: false,
      disabled: false,
    },
    {
      name: '返回系统',
      icon: 'tv',
      path: '/telemetry',
      isDataPlatform: true,
      disabled: false,
    },
    {
      name: '返回大屏',
      icon: 'earth',
      path: '/screen',
      isDataPlatform: true,
      disabled: true,
    },
  ].filter((e) => e.isDataPlatform === Boolean(route.meta?.isDataPlatform))
})

/**
 * 退出系统
 */
const op = ref()
const logoutAction = (event: MouseEvent) => {
  op.value.toggle(event)
}
</script>

<template>
  <div
    class="sidebar base-color h-screen select-none px-[6px] transition-all duration-300"
    id="main-sidebar"
    :class="{ 'w-[44px]': !isExpand, 'w-[188px] rounded-r-xl': isExpand }"
    @mouseenter="handleMouseEnter"
    @mouseleave="handleMouseLeave"
  >
    <div class="logo flex items-center justify-center">
      <img
        src="@/assets/icons/logo.svg"
        class="inline-block w-full transition-all duration-300"
        alt="logo"
        :class="{ 'h-[19px] opacity-0': !isExpand }"
      />
      <img
        src="@/assets/icons/logo-mini.svg"
        class="inline-block transition-all duration-300"
        alt="logo"
        :class="{
          'opacity-1 w-full': !isExpand,
          'w-[21px] opacity-0': isExpand,
        }"
      />
    </div>
    <PanelMenu :is-expand="isExpand" class="overflow-auto" />
    <!-- footer -->
    <div>
      <div
        v-for="item in others"
        :key="item.name"
        @click="goPage(item)"
        class="mb-1 flex h-8 items-center overflow-hidden rounded-md px-2 hover:bg-[#8C8C8D]"
        :class="{
          'cursor-not-allowed': item.disabled,
          'cursor-pointer': !item.disabled,
        }"
      >
        <div>
          <svg-icon
            :icon-class="item.icon"
            size="16px"
            :color="isExpand ? '#e7eff9' : '#8e8e8e'"
          />
        </div>
        <span
          class="ml-3 flex-auto whitespace-nowrap text-xs font-normal tracking-wider text-[#e7eff9]"
        >
          {{ item.name }}
        </span>
      </div>
      <div
        class="mb-4 transition-all duration-300"
        :class="{
          'rounded bg-[#3d3c40] p-1': isExpand,
          'py-1': !isExpand,
        }"
      >
        <!-- 盯住 -->
        <div
          class="mb-2 flex h-7 cursor-pointer items-center overflow-hidden rounded transition-all duration-300"
          @click="peg"
          :class="{
            'bg-[#a9dfd8] text-[#29282d]': isPeg,
            'bg-[#232227] px-1': isExpand,
            'px-2': !isExpand,
          }"
        >
          <div>
            <svg-icon
              icon-class="peg"
              size="16px"
              :color="isPeg ? '#29282d' : isExpand ? '#e7eff9' : '#8e8e8e'"
            />
          </div>
          <span
            class="ml-3 whitespace-nowrap text-xs font-normal tracking-wider transition-all duration-300"
          >
            钉住菜单
          </span>
        </div>
        <!-- 退出 -->
        <div
          class="flex h-11 items-center overflow-hidden rounded transition-all duration-300"
          :class="{
            'bg-[#232227] px-1': isExpand,
            'px-0': !isExpand,
          }"
        >
          <div class="ml-1">
            <img
              src="@/assets/images/avatar.png"
              class="inline-block h-7 w-7"
            />
          </div>
          <div
            class="logout-right h-8 overflow-hidden transition-all duration-300"
            :class="{
              'w-0': !isExpand,
              'w-28': isExpand,
            }"
          >
            <div class="flex h-4 flex-1 flex-nowrap justify-between">
              <span class="txxt-[#e7eff9] ml-2 whitespace-nowrap">
                {{ userStore.userInfo?.nickname || '未知用户' }}
              </span>
              <Button class="exit-button" text label="" @click="logoutAction">
                <svg-icon icon-class="more" size="14px" color="#fff" />
              </Button>
              <Popover ref="op" class="exit-button-popover">
                <div class="flex">
                  <div class="flex items-center justify-center">
                    <img
                      src="@/assets/images/avatar.png"
                      class="inline-block h-7 w-7"
                    />
                  </div>
                  <div
                    class="logout-right h-8 w-28 overflow-hidden transition-all duration-300"
                  >
                    <div class="flex h-4 flex-1 flex-nowrap justify-between">
                      <span class="txxt-[#e7eff9] ml-2 whitespace-nowrap">
                        {{ userStore.userInfo?.nickname || '未知用户' }}
                      </span>
                    </div>
                    <div
                      class="ml-2 w-40 origin-left scale-[0.75] overflow-hidden whitespace-nowrap leading-4 text-[#8e8e8e]"
                    >
                      {{
                        `${userStore.userInfo?.department}-${userStore.userInfo?.position}`
                      }}
                    </div>
                  </div>
                </div>
                <div class="mt-2 h-8">
                  <Button class="exit-button2" text @click="logout">
                    <svg-icon icon-class="logout" size="14px" color="#fff" />
                    <span>退出系统</span>
                  </Button>
                </div>
              </Popover>
            </div>
            <div
              class="ml-2 w-40 origin-left scale-[0.7] overflow-hidden whitespace-nowrap leading-4 text-[#8e8e8e]"
            >
              {{
                `${userStore.userInfo?.department}-${userStore.userInfo?.position}`
              }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<style lang="scss">
.exit-button-popover {
  width: 168px;
  background-color: rgba($color: #1b1b1b, $alpha: 70%);
  backdrop-filter: blur(4px);
  border-radius: 4px;
  box-shadow: 0 4px 4px rgb(0 0 0 / 25%);

  .p-popover-content {
    .exit-button2 {
      justify-content: flex-start;
      width: 100% !important;
      height: 100% !important;
      padding-left: 10px;
      color: #e7eff9 !important;
      background-color: transparent !important;

      &:hover {
        background-color: #3a3a3b !important;
      }
    }
  }
}
</style>
<style lang="scss" scoped>
.sidebar {
  display: flex;
  flex-direction: column;

  .home {
    height: 36px;
  }
}

.logo {
  position: relative;
  height: 105px;
  margin-top: 32px;
  margin-bottom: 44px;
  overflow: hidden;

  img {
    transform: translateX(-70%);

    &:first-child {
      height: 42px;
      transform: translateX(5%);
    }
  }
}

.footer {
  height: 164px;
}

.exit-button {
  padding: 4px 6px;
  margin: 2px;
  background-color: #3d3c40 !important;

  &:hover {
    background-color: #2d2c30 !important;
  }
}
</style>
