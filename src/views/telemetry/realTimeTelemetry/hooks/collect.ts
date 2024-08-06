import { querySubscribeParamGroup } from '@/api/sat-telemetry/TelemetryFrameModel'
import { useAppStore } from '@/store/modules/app'
import { useRealTimeTelemetryStore } from '@/store/modules/realTimeTelemetry'
import Emits from '@/utils/eventbus'

const RTTStore = useRealTimeTelemetryStore()
const app = useAppStore()

export const useCollect = () => {
  const addCollect = (data: any) => {
    Emits.$emit('showCollectDialog', data)
  }

  return { addCollect }
}

export const useCurveGroup = () => {
  const addCurveGroup = (row: any) => {
    Emits.$emit('showCurveGroupDialog', {
      parent: RTTStore.currentTab,
      data: row,
    })
  }

  return { addCurveGroup }
}

// 获取已经设置的分组
export const useGetQuerySubscribeParamGroup = () => {
  const getQuerySubscribeParamGroup = async () => {
    if (!app.satellite?.id) {
      return
    }
    const res = await querySubscribeParamGroup()
    RTTStore.setCurveGroup(res.info)
  }

  watch([() => app.satellite?.id], () => {
    getQuerySubscribeParamGroup()
  })
  onMounted(() => {
    getQuerySubscribeParamGroup()
  })
}
