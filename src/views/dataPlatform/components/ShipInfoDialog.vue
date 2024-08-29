<template>
  <div>
    <Dialog
      v-model:visible="visible"
      :modal="false"
      :closable="false"
      :style="{ width: '323px', border: 'none' }"
      :pt="dialogPtOptions"
    >
      <template #header>
        <div class="flex w-full flex-col">
          <div class="flex h-8 items-center">
            <div
              class="ml-4 flex h-7 w-7 items-center justify-center rounded-lg bg-[#2A2A2A]"
            >
              <svg-icon size="28px" :icon-class="shipInfo.shipTypeDesc" />
            </div>
            <div class="ml-4 flex-1">
              <div class="text-sm">船舶名称</div>
              <div class="text-[#727272]">
                {{ shipInfo.shipTypeDesc }}（船舶类型）
              </div>
            </div>
            <Button
              size="small"
              severity="secondary"
              icon="pi pi-times"
              text
              rounded
              @click="closeDialog"
            />
          </div>
          <div class="mt-2 flex w-full items-start">
            <div class="h-0.5 w-12 bg-[#C7C5C5]"></div>
            <div class="h-px w-auto flex-1 bg-[#5d5d5d]"></div>
            <div class="ml-0.5 h-px w-3 bg-[#60F1EC]"></div>
          </div>
        </div>
      </template>
      <template #default>
        <div class="flex flex-col gap-3">
          <div class="rounded-xl bg-[#262626] px-4 py-3">
            <div class="mb-4 flex h-8 items-center justify-between">
              <span class="w-20">当前状态</span>
              <Button label="轨迹查询" class="round-button" unstyled />
            </div>
            <div class="mb-3 flex h-7">
              <div class="w-1/2">
                <p class="inline-block scale-90 text-[#727272]">起点</p>
                <p class="ml-px text-[#C7C5C5]">{{ shipInfo.source }}</p>
              </div>
              <div class="w-1/2">
                <p class="ml-px inline-block scale-90 text-[#727272]">目的地</p>
                <p class="ml-1 text-[#C7C5C5]">{{ shipInfo.destination }}</p>
              </div>
            </div>
            <div class="mb-3 flex h-7">
              <div class="w-1/2">
                <p class="inline-block scale-90 text-[#727272]">出发时间</p>
                <p class="ml-px text-[#C7C5C5]">
                  {{ shipInfo.startTime.slice(0, -3) }}
                </p>
              </div>
              <div class="w-1/2">
                <p class="ml-px inline-block scale-90 text-[#727272]">
                  预到时间
                </p>
                <p class="ml-1 text-[#C7C5C5]">
                  {{ shipInfo.expectedEndTime.slice(0, -3) }}
                </p>
              </div>
            </div>
            <div class="flex h-7 items-center">
              <FerryProgress :progress="progress" />
            </div>
            <div class="flex h-14 items-center">
              <div class="flex w-1/3 flex-col items-start">
                <p class="inline-block scale-90 text-[#727272]">呼号</p>
                <p class="ml-px text-[#C7C5C5]">
                  {{ shipInfo.callSign }}
                </p>
              </div>
              <div class="rounded-px h-5 w-px bg-[#565656]"></div>
              <div class="flex w-1/3 flex-col items-center">
                <p class="inline-block scale-90 text-[#727272]">MMSI</p>
                <p class="ml-px text-[#C7C5C5]">
                  {{ shipInfo.mmsi }}
                </p>
              </div>
              <div class="rounded-px h-5 w-px bg-[#565656]"></div>
              <div class="flex w-1/3 flex-col items-end">
                <p class="inline-block scale-90 text-[#727272]">MMSI</p>
                <p class="ml-px text-[#C7C5C5]">{{ shipInfo.mmsi }}</p>
              </div>
            </div>
          </div>
          <div class="rounded-xl bg-[#262626] px-4 py-3">
            <div class="flex h-8 items-center">
              <div class="flex w-1/3 flex-col items-start">
                <p class="inline-block scale-90 text-[#727272]">状态</p>
                <p class="ml-px text-[#C7C5C5]">
                  {{ shipInfo.shipStatusDesc }}
                </p>
              </div>
              <div class="rounded-px h-5 w-px bg-[#565656]"></div>
              <div class="flex w-1/3 flex-col items-center">
                <p class="inline-block scale-90 text-[#727272]">长宽</p>
                <p class="ml-px text-[#C7C5C5]">
                  {{ shipInfo.shipLength }},{{ shipInfo.width }}
                </p>
              </div>
              <div class="rounded-px h-5 w-px bg-[#565656]"></div>
              <div class="flex w-1/3 flex-col items-end">
                <p class="inline-block scale-90 text-[#727272]">吃水</p>
                <p class="ml-px text-[#C7C5C5]">
                  {{ shipInfo.draught }}
                </p>
              </div>
            </div>
          </div>
          <div class="rounded-xl bg-[#262626] px-4 py-3">
            <div class="flex h-8 items-center">
              <div class="flex w-1/3 flex-col items-start">
                <p class="inline-block scale-90 text-[#727272]">船首向</p>
                <p class="ml-px text-[#C7C5C5]">
                  {{ shipInfo.bowDirection }}
                </p>
              </div>
              <div class="rounded-px h-5 w-px bg-[#565656]"></div>
              <div class="flex w-1/3 flex-col items-center">
                <p class="inline-block scale-90 text-[#727272]">航迹向</p>
                <p class="ml-px text-[#C7C5C5]">
                  {{ shipInfo.trackDirection }}
                </p>
              </div>
              <div class="rounded-px h-5 w-px bg-[#565656]"></div>
              <div class="flex w-1/3 flex-col items-end">
                <p class="inline-block scale-90 text-[#727272]">航速</p>
                <p class="ml-px text-[#C7C5C5]">
                  {{ shipInfo.shipSpeed }}
                </p>
              </div>
            </div>
          </div>
          <div class="ml-2 scale-90">
            <span class="text-[#727272]">更新时间：</span>
            <span class="text-[#C7C5C5]">
              {{ shipInfo.updateTime }}
            </span>
          </div>
        </div>
      </template>
    </Dialog>
  </div>
</template>

<script lang="ts" setup>
import FerryProgress from '@/components/FerryProgress/index.vue'
import SvgIcon from '@/components/SvgIcon/index.vue'
import EventBus from '@/utils/eventbus'

const dialogPtOptions = {
  mask: {
    class: 'ship-info-dialog-mask', // 给 p-dialog-mask 添加自定义类
  },
}

const visible = ref(false)

const closeDialog = () => {
  visible.value = false
  EventBus.$emit('closeAll')
}
const progress = ref(0.8)

const shipInfo = ref({
  shipName: '船名',
  mmsi: '319211600',
  imo: '9468310',
  latitude: 123.14323,
  longitude: 23.44232,
  source: '澳大利亚',
  destination: '中国',
  startTime: '2024-01-01 00:00:00',
  expectedEndTime: '2024-07-07 00:00:00',
  callSign: 'ZGOK7',
  shipTypeDesc: '渔船',
  shipLength: '332m',
  width: '46m',
  draught: '10.8',
  bowDirection: '-',
  trackDirection: '-',
  shipSpeed: '10 节',
  updateTime: '2024-07-07 12:30 UTC',
  shipStatusDesc: '行驶中',
})

onMounted(() => {
  EventBus.$on('toggleShipInfoDialog', (val: boolean) => {
    visible.value = val
  })
  EventBus.$on('showShipInfo', (showShipInfo: any) => {
    visible.value = true
    shipInfo.value = showShipInfo
  })
})
</script>
<style lang="scss">
.ship-info-dialog-mask {
  // align-items: flex-start !important;
  // justify-content: flex-end !important;

  .p-dialog {
    position: relative;
    top: 16px;
    right: 76px;
    max-height: calc(100vh - 32px);

    .p-dialog-header {
      padding: 16px;
    }

    .p-dialog-content {
      padding: 0 8px 16px !important;

      .p-panel {
        background-color: #262626;
        border: none;

        .p-panel-header {
          .p-panel-header-actions {
            .p-button {
              background: transparent !important;

              i {
                font-size: 12px;
                color: #4a4a4a;
              }
            }
          }
        }
      }
    }
  }
}
</style>
<style lang="scss" scoped>
:deep(.round-button) {
  padding: 2px 8px;
  line-height: 13px;
  color: #727272;
  border: 1px solid #565656;
  border-radius: 12px;

  &:hover {
    color: #929292;
    border-color: #969696;
  }
}

.triangle-right {
  position: absolute;
  right: -3px;
  width: 0;
  height: 0;
  border-top: 3px solid transparent;
  border-bottom: 3px solid transparent;
  border-left: 6px solid #565656;
}
</style>
