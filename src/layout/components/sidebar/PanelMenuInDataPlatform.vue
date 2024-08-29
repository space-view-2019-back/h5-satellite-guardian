<script setup lang="ts">
import SvgIcon from '@/components/SvgIcon/index.vue'
import { PlatformEnum } from '@/enums/PlatformEnum'
import router from '@/router'
import { useAppStore } from '@/store'

const props = withDefaults(
  defineProps<{
    isExpand: boolean
  }>(),
  {
    isExpand: false,
  }
)

const app = useAppStore()

const showId = ref('')
const showAnimate = (data: any) => {
  if (showId.value == data.id) {
    showId.value = ''
  } else {
    showId.value = data.id
  }
  // items.value[1].children.push({
  //   label: 'Test',
  //   id: 'test',
  // })
  setCurrent(data)
}

const currentItem = ref({
  pId: '2',
  id: '',
})

const setCurrent = (data: any, children?: any) => {
  if (children) {
    currentItem.value = {
      pId: data.id,
      id: children.id,
    }
    return
  }
  currentItem.value.pId = data.id
  currentItem.value.id = ''
  router.push(`${data.path}`)
}

const items = ref<any>([
  {
    label: 'AIS数据展示',
    id: '1',
    icon: 'display',
    path: '/dataPlatform',
    children: [],
  },
  {
    label: 'AIS解析统计',
    id: '2',
    icon: 'statistics',
    path: '/dataCount',
    children: [],
  },
  {
    label: 'CXW推送统计',
    id: '3',
    icon: 'push',
    path: '/CXWCount',
    children: [],
  },
  {
    label: 'AIS数据统计',
    id: '4',
    icon: 'push2',
    children: [],
    path: '/dataManagement',
  },
])
</script>

<template>
  <div
    class="panel-menu y-transition"
    v-auto-animate
    :class="{ minPanelmMnu: !isExpand }"
  >
    <div class="grouping mb-5" v-for="item in items" :key="item.id">
      <div
        :class="{
          'primary-color': item.id == currentItem.pId,
        }"
        class="grouping-header flex w-full cursor-pointer items-center overflow-hidden rounded-md px-1"
        @click="showAnimate(item)"
      >
        <div>
          <svg-icon
            class="ml-1"
            :icon-class="item.icon"
            size="14px"
            :color="item.id == currentItem.pId ? '#29282d' : '#e7eff9'"
          />
        </div>
        <span
          class="y-transition ml-3 flex-auto whitespace-nowrap text-xs font-normal text-stone-900"
          :class="[
            item.id == currentItem.pId ? 'text-[#29282d]' : 'text-[#e7eff9]',
          ]"
        >
          {{ item.label }}
        </span>

        <i class="pi" style="font-size: 2rem"></i>
        <img
          v-if="isExpand && item.children && item.children.length"
          src="@/assets/icons/arrow-top.svg"
          alt="arrow"
          :class="[showId == item.id ? 'rotate-reset' : 'rotate180']"
        />
      </div>
      <div
        class="vacancy"
        v-if="
          isExpand &&
          item.id == currentItem.pId &&
          item.children &&
          item.children.length
        "
      ></div>
      <div
        class="grouping-children"
        v-auto-animate
        :class="{ 'retract-grouping-children': showId != item.id }"
        :style="{ height: isExpand ? item.children.length * 36 - 4 + 'px' : 0 }"
      >
        <div
          class="grouping-item h-8 w-11/12 cursor-pointer whitespace-nowrap leading-7"
          v-for="children in item.children"
          :key="children.id"
          @click="setCurrent(item, children)"
          :class="{ 'active-grouping-item': currentItem.id == children.id }"
        >
          <div class="text-xs">
            {{ children.label }}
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
  width: 164px;

  .grouping-children {
    width: 75%;
    margin-left: 15%;
    overflow: hidden;
    border-left: 1px solid #a9a9ab;
    transition: all 0.3s;

    .grouping-item {
      display: flex;
      align-items: center;
      height: 32px;
      padding-left: 22px;
      margin-bottom: 4px;

      span {
        color: #8e8e8e;
      }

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
        width: 0;
      }
    }
  }

  .vacancy {
    height: 5px;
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

.grouping-header {
  height: 36px;
}

.rotate45 {
  transform: rotate(45deg);
}
</style>
