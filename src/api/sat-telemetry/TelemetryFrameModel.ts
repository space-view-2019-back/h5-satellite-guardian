import axios from '@/utils/request'

import {
  queryFrameQualityDataQuery,
  queryFrameQualityDataRES,
} from './types/TelemetryFrameModelTypes'

export const queryFrameQualityData = (data: queryFrameQualityDataQuery) => {
  return axios.post<queryFrameQualityDataRES>(
    `/sat-telemetry-consumer/telemetryFrame/queryFrameQualityData`,
    data
  )
}
