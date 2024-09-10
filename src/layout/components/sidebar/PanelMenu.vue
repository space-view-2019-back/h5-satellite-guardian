<script setup lang="ts">
import SvgIcon from '@/components/SvgIcon/index.vue'
import { asyncRoutes } from '@/router/asyncRoutes'
import { useAppStore } from '@/store'

const app = useAppStore()
const route = useRoute()
const router = useRouter()

const props = withDefaults(
  defineProps<{
    isExpand: boolean
  }>(),
  {
    isExpand: false,
  }
)

const currenLevel1tMenuName = ref('')
const currentItem = ref({
  pName: '',
  name: '',
})

/**
 * 更新当前选中的菜单项
 */
const updateCurrentItem = (pName: string, name: string) => {
  currentItem.value = { pName, name }
}

/**
 * 查找并设置当前选中的菜单项
 */
const findAndUpdateCurrentItem = () => {
  const routeName = route.name
  asyncRoutes.some((parent) => {
    return parent.children?.some((child) => {
      if (child.name === routeName) {
        updateCurrentItem(parent.name, child.name)
        return true
      }
    })
  })
}

onMounted(findAndUpdateCurrentItem)

/**
 * 监听路由变化，更新当前选中的菜单项，避免手动跳转菜单时，菜单项没有高亮
 */
watch(
  () => route.name,
  () => {
    findAndUpdateCurrentItem()
  }
)

/**
 * 点击一级菜单
 */
const showAnimate = (data: any) => {
  if (currenLevel1tMenuName.value === data.name) {
    // 两次点击同一个一级菜单，收起
    currenLevel1tMenuName.value = ''
  } else {
    currenLevel1tMenuName.value = data.name
    const child = data.children.find((e: any) => e.name === route.name)

    if (data.children.length < 2) {
      // 只有一个子菜单，可能直接跳转
      if (data.path === route.path) {
        // 重新回到当前页面，只需更新当前选中的菜单项
        updateCurrentItem(data.name, child?.name || '')
      } else {
        router.push({ path: data.path })
      }
    } else {
      // 有多个子菜单，展开
      updateCurrentItem(data.name, child?.name || '')
    }
  }
}

const menus = computed(() => {
  return asyncRoutes.filter((item) => {
    if (route.meta?.isDataPlatform) {
      return item.meta?.isDataPlatform === true
    } else {
      return !Boolean(item.meta?.isDataPlatform)
    }
  })
})

const setCurrent = (parent: any, child: any, isJump: boolean) => {
  updateCurrentItem(parent.name, child?.name || '')

  if (isJump) {
    router.push({
      path: parent.path,
    })
  }
}

/**
 * 获取icon颜色
 */
const getIconColor = (name: string) => {
  if (currentItem.value.pName === name) {
    return '#29282d'
  } else if (!props.isExpand) {
    return '#8e8e8e'
  } else {
    return '#e7eff9'
  }
}
</script>

<template>
  <div
    class="panel-menu y-transition"
    v-auto-animate
    :class="{ minPanelmMnu: !isExpand }"
  >
    <div class="grouping mb-2" v-for="item in menus" :key="item.name">
      <div
        :class="{
          'primary-color': item.name == currentItem.pName,
        }"
        class="flex h-8 cursor-pointer items-center overflow-hidden rounded-md px-1 hover:bg-[#8C8C8D]"
        @click="showAnimate(item)"
      >
        <div class="pl-[12px]">
          <svg-icon
            class="-translate-x-1/2"
            :icon-class="item.meta.icon"
            :size="item.meta?.iconSize || '12px'"
            :color="getIconColor(item.name)"
          />
        </div>
        <span
          class="y-transition-1 ml-3 flex-auto whitespace-nowrap text-xs font-normal tracking-wider"
          :class="[
            item.name == currentItem.pName
              ? 'text-[#29282d]'
              : 'text-[#e7eff9]',
          ]"
        >
          {{ item.meta.title }}
        </span>
        <svg-icon
          v-if="item.children && item.children.length > 1"
          icon-class="arrow-top"
          :size="item.meta?.iconSize || '12px'"
          class="mr-1 transition-all duration-300"
          :class="[
            currenLevel1tMenuName == item.name ? 'rotate-0' : 'rotate-180',
            item.name == currentItem.pName
              ? 'text-[#29282d]'
              : 'text-[#e7eff9]',
          ]"
        />
      </div>
      <div
        class="h-[5px]"
        v-if="
          item.name == currentItem.pName &&
          item.children &&
          item.children.length > 1
        "
      ></div>
      <div
        v-if="item.children && item.children.length > 1"
        class="grouping-children"
        :class="{
          'retract-grouping-children': currenLevel1tMenuName !== item.name,
        }"
        :style="{
          height: isExpand ? item.children!.length * 36 - 4 + 'px' : 0,
        }"
      >
        <div
          class="grouping-item h-8 w-11/12 cursor-pointer whitespace-nowrap leading-7"
          v-for="child in item.children"
          :key="child.name"
          @click="setCurrent(item, child, true)"
          :class="{ 'active-grouping-item': currentItem.name == child.name }"
        >
          <div class="text-xs tracking-wider">
            {{ child.meta.title }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.panel-menu {
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: start;
  width: 176px;

  .grouping-children {
    width: 75%;
    margin-left: 15%;
    overflow: hidden;
    transition: all 0.3s;

    .grouping-item {
      display: flex;
      align-items: center;
      height: 32px;
      padding: auto 2px;
      padding-left: 22px;
      color: #8e8e8e;
      border-left: 1px solid #a9a9ab;

      &::before {
        display: inline-block;
        width: 2px;
        content: ' ';
      }
    }

    .active-grouping-item {
      height: 32px;
      color: #6dffe9;
      border-left: 2px solid #6dffe9;

      &::before {
        width: 1px;
      }
    }
  }

  // 收起
  .retract-grouping-children {
    height: 0 !important;
    overflow: hidden;
    transition: all 0.3s;
  }
}

.minPanelmMnu {
  width: 32px !important;
}

.rotate45 {
  transform: rotate(45deg);
}
</style>
