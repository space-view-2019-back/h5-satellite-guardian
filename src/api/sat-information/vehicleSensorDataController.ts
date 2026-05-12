import axios from '@/utils/request'

// 获取车辆列表
export const vehicleListApi = () => {
  return axios.post<VehicleItem[]>(
    `/sat-vehicle/vehicleSensorData/vehicleList`,
    {}
  )
}

// 刷新车辆航班缓存
export const refreshVehicleCacheApi = () => {
  return axios.post<any>(`/sat-vehicle/vehicleSensorData/refresh`, {})
}

// 获取最新的车载数据
export const lastVehicleSensorDataApi = (vehicleId: string) => {
  return axios.post<LastVehicleSensor>(
    `/sat-vehicle/vehicleSensorData/lastVehicleSensorData`,
    {
      vehicleId,
    }
  )
}

// 获取车载传感器数据
export const getVehicleGpsDataApi = (data: GetVehicleSensorDataQuery) => {
  return axios.postJson<GetVehicleSensorDataItem[]>(
    `/sat-vehicle/vehicleSensorData/getVehicleGpsData`,
    data
  )
}

// 获取车载传感器图表数据
export const getVehicleSensorChartDataApi = (
  data: GetVehicleSensorDataQuery
) => {
  return axios.postJson<VehicleSensorChartData>(
    `/sat-vehicle/vehicleSensorData/getVehicleSensorChartData`,
    data
  )
}

export interface VehicleSensorChartData {
  [key: string]: any[][]
}

export interface GetVehicleSensorDataItem {
  lat: number
  lon: number
  time: string
  rotationAngle?: number
}

export interface GetVehicleSensorDataQuery {
  vehicleTrainId: string
  startTime: string
  endTime: string
  paramKeys: string[]
}

// 最新车辆传感器数据接口
export interface LastVehicleSensor {
  id: string
  carId: number | string
  vehicleTrainId: number | string
  carName: string
  reportTime: string
  temp1: number
  temp2: number
  humidity1: number
  humidity2: number
  pm51: number
  pm52: number
  accelAxisX1: number
  accelAxisY1: number
  accelAxisZ1: number
  accelAxisX2: number
  accelAxisY2: number
  accelAxisZ2: number
  gpsCode: string
  gpsDesc: string
  latitude: number
  longitude: number
  createdAt: string
}

// 车辆传感器数据接口
export interface VehicleSensorData {
  id: string
  carId: string
  vehicleTrainId: number | string
  carName: string
  reportTime: string
  gpsTime: string
  temp1: number
  temp2: number
  humidity1: number
  humidity2: number
  pm51: number
  pm52: number
  accelAxisX1: number
  accelAxisY1: number
  accelAxisZ1: number
  accelAxisX2: number
  accelAxisY2: number
  accelAxisZ2: number
  gpsCode: string
  gpsDesc: string
  latitude: number
  longitude: number
  createdAt: string
  dehumidifierStatus?: 0 | 1
  ffuStatus?: 0 | 1
  batteryLevel?: number
  powerMode?: 0 | 1
}

// 车辆信息接口
export interface VehicleItem {
  id: string
  carName: string
  lastSensorDataId: number | string
  lastUpdatedAt: string
  vehicleTrainId: number | string
  extInfo?: string
  destination: string
  estimatedArrival: string
  origin: string
  estimatedDeparture: string
  paused: boolean
  lastVehicleSensorData: VehicleSensorData
}
