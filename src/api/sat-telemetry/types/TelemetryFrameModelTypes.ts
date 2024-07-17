export type queryFrameQualityDataQuery = {
  satelliteId?: string
  planId?: string
}

export type queryFrameQualityDataRES = {
  timeList: string[]
  rightCountList: number[]
  wrongCountList: number[]
  emptyCountList: number[]
}
