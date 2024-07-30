import { useRealTimeTelemetryStore } from '@/store/modules/realTimeTelemetry'
import Emits from '@/utils/eventbus'

const RTTStore = useRealTimeTelemetryStore()

export const useCollect = () => {
  const addCollect = () => {
    Emits.$emit('showCollectDialog')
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
