import { useRealTimeTelemetryStore } from '@/store/modules/realTimeTelemetry'
import { useWebSocketStore } from '@/store/modules/webSocketStore'

export const useWebsocket = () => {
  const socket = useWebSocketStore()
  const RTTStore = useRealTimeTelemetryStore()

  onBeforeMount(() => {
    // socket.connect()
  })
  watch([() => RTTStore.packNodes], () => {
    // const data = { type: 'param', params: '', clearParams: true }
    // socket.send(data)
    // nextTick(() => {
    //   const param = {
    //     type: 'param',
    //     params: RTTStore.packNodes.map((i) => i.id).toString(),
    //     clearParams: false,
    //   }
    //   socket.send(param)
    // })
  })
}
