import { queryAuthedParamGroup } from '@/api/sat-basic/UserModel'
import { useAppStore } from '@/store/modules/app'
import { useRealTimeTelemetryStore } from '@/store/modules/realTimeTelemetry'

const RTTStore = useRealTimeTelemetryStore()

const app = useAppStore()
const realTimeTelemetryStore = useRealTimeTelemetryStore()

/**
 * 获取所有卫星参数
 */
export const useQueryAuthedParamGroup = () => {
  watch([() => app.satellite?.id], () => {
    // getData()
  })

  const getData = async () => {
    const res = await queryAuthedParamGroup()
    realTimeTelemetryStore.setSatelliteGroup(res.info)
  }

  onBeforeMount(() => {
    getData()
  })
}

/**
 * 当前卫星参数
 */
export const useSatelliteParam = () => {
  // 卫星参数
  const satelliteParam = ref()
  // 卫星复选框参数
  const satelliteParamList = ref<
    { label: string; value: string; check: boolean }[]
  >([])
  const getData = () => {
    if (
      !Object.keys(realTimeTelemetryStore.satelliteGroup).length ||
      !app.satellite?.id
    ) {
      return setTimeout(() => {
        getData()
      }, 200)
    }
    if (app.satellite?.id) {
      satelliteParam.value =
        realTimeTelemetryStore.satelliteGroup[app.satellite?.id]
      if (!satelliteParam.value) {
        satelliteParamList.value = []
        return console.log('参数为空: ', satelliteParam.value)
      }

      satelliteParamList.value = Object.keys(satelliteParam.value).map((i) => ({
        label: i,
        value: i,
        check: false,
      }))
    }
  }

  // 删除参数
  const removeParam = (data: any) => {
    const target = satelliteParamList.value.find((i) => i.value == data)
    if (target) {
      target.check = false
    }
  }

  // 全选
  const setCheckAll = (check: boolean) => {
    RTTStore.removeParamAll()
    satelliteParamList.value.forEach((i) => {
      i.check = check
      if (check) {
        RTTStore.setPackNodes(i.value, RTTStore.satelliteParam[i.value])
      }
    })
  }

  watch([() => app.satellite?.id], () => {
    getData()
  })

  onMounted(() => {
    getData()
  })

  return {
    satelliteParam,
    satelliteParamList,
    removeParam,
    setCheckAll,
  }
}
