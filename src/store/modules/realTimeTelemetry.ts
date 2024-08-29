import {
  queryAuthedParamGroupItem,
  queryAuthedParamGroupRES,
} from '@/api/sat-basic/types/UserModelTypes'
import { queryAuthedParamInfo } from '@/api/sat-telemetry/TelemetryFrameModel'
import { AuthedParamInfoRES } from '@/api/sat-telemetry/types/TelemetryFrameModelTypes'
import EventBus from '@/utils/eventbus'

import { useAppStore } from './app'

export const useRealTimeTelemetryStore = defineStore(
  'realTimeTelemetry',
  () => {
    const app = useAppStore()

    /**
     * 所有星座卫星参数
     */
    const satelliteGroup = ref<queryAuthedParamGroupRES>({})
    const setSatelliteGroup = (data: queryAuthedParamGroupRES) => {
      satelliteGroup.value = data
    }

    /**
     * 当前卫星参数
     */
    const satelliteParam = ref<{ [key: string]: queryAuthedParamGroupItem[] }>(
      {}
    )
    const setSatelliteParam = (data: {
      [key: string]: queryAuthedParamGroupItem[]
    }) => {
      satelliteParam.value = data
    }
    // 自动设定当前卫星参数
    const setSatelliteGroupData = () => {
      if (Object.keys(satelliteGroup.value).length && app.satellite?.id) {
        satelliteParam.value = satelliteGroup.value[app.satellite?.id || '']
      } else {
        return setTimeout(() => {
          setSatelliteGroupData()
        }, 100)
      }
    }
    watch([() => app.satellite?.id], () => {
      setSatelliteGroupData()
    })
    // onMounted(() => {
    //   setSatelliteGroupData()
    // })

    /**
     * 用户已选参数 - 包节点
     */
    const packNodes = ref<{ [key: string]: queryAuthedParamGroupItem[] }>({})
    const packNodeLabels = ref<string[]>([])
    const packNodeItems = ref<any[]>([])

    const setPackNodes = (
      label: string,
      nodes: queryAuthedParamGroupItem[]
    ) => {
      packNodes.value[label] = nodes
      packNodeLabels.value.push(label)
      packNodeItems.value.push(nodes)
    }

    /**
     * 删除用户已选参数 - 包节点
     */
    const delPackNodes = (label: string) => {
      const index = packNodeLabels.value.findIndex((i) => i == label)
      packNodeLabels.value.splice(index, 1)
      packNodeItems.value.splice(index, 1)
    }

    /**
     * 删除所有已选参数
     */
    const removeParamAll = () => {
      packNodeItems.value = []
      packNodeLabels.value = []
    }

    /**
     * 跨包参数
     */
    const spanParamsName = ref<string>('')
    const spanParams = ref()
    const paramTitle = '跨包查询 - '
    const setSpanParamsName = (name: string) => {
      if (name) {
        spanParamsName.value = `${paramTitle}${name}`
      } else {
        spanParamsName.value = `${name}`
      }
    }
    const setSpanParams = (data: AuthedParamInfoRES[]) => {
      spanParams.value = data
    }

    /**
     * 用户当前选中的Tba
     */
    const currentTab = ref<string>('')
    const setCurrentTab = (tab: string) => {
      currentTab.value = tab
    }

    /**
     * 曲线分组
     */
    const curveGroup = ref<{ [key: string]: any[] }>({})
    const setCurveGroup = (options: any) => {
      curveGroup.value = options
    }
    const pushCurveGroup = (satelliteId: string, data: any) => {
      if (Array.isArray(curveGroup.value[satelliteId])) {
        const index = curveGroup.value[satelliteId].findIndex(
          (i) => i.groupName == data.groupName
        )
        if (index == -1) {
          curveGroup.value[satelliteId].push(data)
        } else {
          // 不能重复添加
          const _i = curveGroup.value[satelliteId][index].params.findIndex(
            (i: any) => i.id == data.params[0].id
          )
          if (_i == -1) {
            curveGroup.value[satelliteId][index].params.push(...data.params)
          }
        }
      } else {
        curveGroup.value[satelliteId] = [data]
      }
    }

    /**
     * 删除分组
     */
    const removeCurve = (curve: string) => {
      delete curveGroup.value[curve]
    }

    /**
     * 表头全选按钮缓存
     */
    const checkAll = ref(false)
    const setCheckAll = (value: boolean) => {
      checkAll.value = value
    }

    return {
      satelliteGroup,
      setSatelliteGroup,
      satelliteParam,
      setSatelliteParam,
      packNodes,
      setPackNodes,
      currentTab,
      setCurrentTab,
      curveGroup,
      pushCurveGroup,
      setCurveGroup,
      checkAll,
      setCheckAll,
      removeCurve,
      packNodeLabels,
      packNodeItems,
      delPackNodes,
      removeParamAll,
      spanParamsName,
      setSpanParamsName,
      spanParams,
      setSpanParams,
      paramTitle,
    }
  }
)
