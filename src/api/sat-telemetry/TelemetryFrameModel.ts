import axios from '@/utils/request'

import {
  queryFrameQualityDataQuery,
  queryFrameQualityDataRES,
} from './types/TelemetryFrameModelTypes'

export const queryFrameQualityData = (
  data: queryFrameQualityDataQuery
): Promise<ResponseData<queryFrameQualityDataRES>> => {
  return axios.post(
    `/sat-telemetry-consumer/telemetryFrame/queryFrameQualityData`,
    data
  )
}
