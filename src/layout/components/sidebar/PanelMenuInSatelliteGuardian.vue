<script setup lang="ts">
import SvgIcon from '@/components/SvgIcon/index.vue'
import { PlatformEnum } from '@/enums/PlatformEnum'
import router from '@/router'
import { useAppStore } from '@/store'
import { useThemeStore } from '@/store/modules/theme'

const app = useAppStore()

const props = withDefaults(
  defineProps<{
    isExpand: boolean
  }>(),
  {
    isExpand: false,
  }
)

const themeStore = useThemeStore()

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
  pId: 'index',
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
  if (data.id === 'dataPlatform') {
    router.push('/dataPlatform').then(() => {
      app.setPlatform(PlatformEnum.DataPlatform)
    })
  }
}

const items = ref([
  {
    label: '首页',
    id: 'index',
    children: [],
  },
  {
    label: '卫星遥测',
    id: 'chart',
    children: [
      { label: '实时遥测', id: 'chart' },
      { label: '历史查询', id: 'chart1' },
      { label: '数据查询', id: 'chart2' },
      { label: '健康报表生成', id: 'chart3' },
    ],
  },
  {
    label: '卫星遥测2',
    id: 'chart2',
    children: [
      { label: '实时遥测', id: 'chart2' },
      { label: '历史查询', id: 'chart12' },
      { label: '数据查询', id: 'chart22' },
      { label: '健康报表生成', id: 'chart32' },
    ],
  },
  {
    label: '数据平台',
    id: 'dataPlatform',
    children: [],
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
        class="grouping-header flex cursor-pointer items-center overflow-hidden rounded-md px-1"
        @click="showAnimate(item)"
      >
        <div v-if="item.id == currentItem.pId">
          <svg-icon icon-class="chart" size="22px" color="#29282d" />
        </div>
        <div v-else>
          <svg-icon icon-class="home" size="22px" color="#8e8e8e" />
        </div>
        <span
          class="y-transition-1 ml-3 flex-auto whitespace-nowrap text-xs font-normal text-stone-900"
          :class="[item.id == currentItem.pId ? 'text-black' : 'text-white']"
        >
          {{ item.label }}
        </span>

        <i class="pi" style="font-size: 2rem"></i>
        <img
          v-if="item.children && item.children.length"
          src="@/assets/icons/arrow-top.svg"
          alt="arrow"
          :class="[showId == item.id ? 'rotate-reset' : 'rotate180']"
        />
      </div>
      <div
        class="vacancy"
        v-if="
          item.id == currentItem.pId && item.children && item.children.length
        "
      ></div>
      <div
        class="grouping-children"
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
