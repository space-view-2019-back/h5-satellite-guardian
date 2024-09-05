<template>
  <div class="monitor-item">
    <div class="plus-cart cart">
      <div class="content">
        <div class="herder flex text-xs">
          <div class="flex-1">
            <svg-icon icon-class="warn" size="14px" color="#e7eff9" />
            <span class="ml-2" v-if="currentItem.showType == 'view'">
              {{ currentItem.satName }}
            </span>

            <CascadeSelect
              v-else
              v-model="currentItem.satName"
              :options="app.aisSatelliteGroupCascader"
              optionLabel="label"
              optionGroupLabel="label"
              :optionGroupChildren="['children']"
              placeholder="选择卫星"
            />
          </div>
          <div
            class="cursor-pointer"
            @click="save"
            v-if="currentItem.showType == 'add'"
          >
            <svg-icon icon-class="save" size="16px" color="#a9dfd8" />
          </div>
          <div class="cursor-pointer" @click="edit" v-else>
            <svg-icon icon-class="edit" size="16px" color="#a9dfd8" />
          </div>
          <div
            class="flex w-5 cursor-pointer justify-end"
            @click="removeConfirm($event)"
          >
            <div class="relative translate-x-2">
              <svg-icon icon-class="remove" size="16px" color="#a9dfd8" />
            </div>
          </div>
        </div>
        <div class="cunt text-xs" v-if="currentItem.showType === 'view'">
          {{ currentItem.count }} 包 {{ currentItem.day }} 天
        </div>
        <div
          class="cunt flex items-center text-xs"
          v-if="currentItem.showType === 'add'"
        >
          <InputText type="text" v-model="currentItem.count" class="mr-1" />
          包
          <InputText type="text" v-model="currentItem.day" class="m-1" />
          天
        </div>
        <div class="status" v-if="currentItem.showType === 'view'">
          <div class="status-btn" v-if="currentItem.enable">
            <span class="text-10">正在监视</span>
          </div>
          <div class="status-btn stop" v-else>
            <span class="text-10">停止监视</span>
          </div>
        </div>
        <div class="status flex items-center" v-else>
          <span>是否监视</span>
          <ToggleSwitch class="ml-2" v-model="currentItem.enable" />
        </div>
        <div class="line"></div>
      </div>
      <div class="footer flex">
        <div class="label">通知人</div>
        <div class="user-list flex-1 text-right">-</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAppStore } from '@/store'
import ToastUtil from '@/utils/toastUtil'
import { useConfirm } from 'primevue/useconfirm'

type PropsType = {
  data: {
    satelliteId: string
    satName: string
    day: number
    count: number
    enable: boolean
    showType: 'add' | 'edit' | 'view'
  }
  index: number
}
const props = withDefaults(defineProps<PropsType>(), {
  data: () => ({
    satelliteId: '',
    satName: 'XXX',
    day: 1,
    count: 1,
    enable: false,
    showType: 'add',
  }),
  index: 0,
})

const Emits = defineEmits(['data', 'save', 'remove'])

const app = useAppStore()

const currentItem = ref({
  satelliteId: '',
  satName: 'XXX',
  day: 1,
  count: 1,
  enable: false,
  showType: 'add',
})

watch(
  [() => props.data],
  () => {
    currentItem.value = { ...props.data }
  },
  { immediate: true, deep: true }
)

const save = async () => {
  if (!currentItem.value.satName) {
    ToastUtil.error('请输入卫星名称')
    return
  }
  // @ts-ignore
  const [satName, satelliteId] = currentItem.value.satName.key.split('@')

  currentItem.value.showType = 'view'
  Emits('save', {
    data: { ...currentItem.value, satelliteId, satName },
    index: props.index,
  })
}

const confirm = useConfirm()
const removeConfirm = (event: any) => {
  nextTick(() => {
    confirm.require({
      target: event.currentTarget,
      message: '是否确认删除?',
      position: 'left',
      icon: 'pi pi-exclamation-triangle',
      acceptClass: 'monitor-item-accept',
      rejectClass: 'monitor-item-reject',
      rejectProps: {
        label: '取消',
        severity: 'secondary',
        outlined: true,
      },
      acceptProps: {
        label: '确定',
      },
      accept: () => {
        console.log('删除')
        Emits('remove', props.index)
      },
      reject: () => {},
    })
  })
}

const edit = () => {
  const constellation = app.satelliteGroupCascader.find((i) =>
    i.cIds.includes(currentItem.value.satelliteId)
  )
  if (constellation && Array.isArray(constellation.children)) {
    const satellite = constellation?.children.find(
      (i) => i.id == currentItem.value.satelliteId
    )
    if (satellite) {
      // @ts-ignore
      currentItem.value.satName = {
        ...satellite,
      }
      currentItem.value.showType = 'add'
    }
  }
}
</script>

<style scoped lang="scss">
.cart {
  width: 204px;
  height: 143px;
  padding: 12px;
  border: 1px solid $borderColor;
  border-radius: $tabRadius;

  .herder {
    height: 32px;
    line-height: 32px;

    :deep(.p-cascadeselect) {
      margin-left: 8px;
      border: 0;

      .p-cascadeselect-label {
        padding: 0;
      }
    }
  }

  :deep(.p-inputtext) {
    width: 16px;
    height: 14px;
    padding: 0;
    font-size: 12px;
    text-align: center;
    border-radius: 2px;
  }

  .cunt {
    height: 22px;
    line-height: 22px;
  }

  .status {
    height: 25px;
    line-height: 25px;

    .status-btn {
      display: inline-block;
      padding: 2px 6px;
      line-height: 13px;
      color: #a9dfd8;
      background-color: #383e42;
      border: 1px solid #a9dfd8;
      border-radius: 4px;
    }

    .stop {
      color: #ec756f;
      background-color: #433236;
      border: 1px solid #ff7e78;
    }
  }

  :deep(.p-toggleswitch) {
    width: 32px;
    height: 16px;

    .p-toggleswitch-slider::before {
      width: 12px;
      height: 12px;
      transform: translateY(27%);
    }
  }

  :deep(.p-toggleswitch-checked) {
    .p-toggleswitch-slider {
      background-color: #383e42;
    }

    .p-toggleswitch-slider::before {
      left: 17px !important;
      background-color: #a9dfd8;
    }
  }

  :deep(
      .p-toggleswitch:not(.p-disabled):has(
          .p-toggleswitch-input:hover
        ).p-toggleswitch-checked
    ) {
    .p-toggleswitch-slider {
      background-color: #485055;
    }

    .p-toggleswitch-slider::before {
      background-color: #9fd1ca;
    }
  }

  .line {
    width: 100%;
    height: 1px;
    margin-top: 8px;
    box-shadow:
      0 -2px 4px 0 rgb(0 0 0 / 25%),
      0 -0.5px 0.7px 0 #130d0d;
  }

  .footer {
    height: 24px;
    margin-top: 8px;
    line-height: 24px;

    .label {
      font-size: 10px;
      color: #8e8e8e;
    }
  }
}
</style>

<style lang="scss">
.monitor-item {
  margin-right: 12px;
  margin-bottom: 12px;
}

.monitor-item-reject {
  height: 24px;
  margin-left: 80px;
  font-size: 10px;
  line-height: 24px;
  border-color: transparent !important;

  span {
    font-size: 10px;
  }
}

.monitor-item-accept {
  height: 24px;
  line-height: 24px;
  color: #29282d;
  background-color: #a9dfd8 !important;
  border-color: transparent !important;

  span {
    font-size: 10px;
    font-weight: bold;
  }
}
</style>
