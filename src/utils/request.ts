import { TOKEN_KEY } from '@/enums/CacheEnum'
import { ResultEnum } from '@/enums/ResultEnum'
import { useUserStoreHook } from '@/store/modules/user'
import ToastUtil from '@/utils/toastUtil'
import axios, {
  AxiosError,
  AxiosInstance,
  AxiosRequestConfig,
  InternalAxiosRequestConfig,
} from 'axios'
import qs from 'qs'

// 创建 axios 实例
const service: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_APP_BASE_API,
  timeout: 50000,
  headers: { 'Content-Type': 'application/json;charset=utf-8' },
})

// 请求拦截器
service.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const accessToken = localStorage.getItem(TOKEN_KEY)
    if (accessToken) {
      config.headers.Authorization = accessToken
    }
    return config
  },
  (error: any) => {
    return Promise.reject(error)
  }
)

// 响应拦截器
service.interceptors.response.use(
  (response) => {
    const { success, msg, status } = response.data
    if (success || status) {
      return response.data
    }
    ToastUtil.error(msg || '系统出错')
    return Promise.reject(new Error(msg || 'Error'))
  },
  (error: any) => {
    // 异常处理
    if (error.response.data) {
      const { code, msg } = error.response.data
      if (code === ResultEnum.TOKEN_INVALID) {
        ToastUtil.info('您的会话已过期，请重新登录')
        // useUserStoreHook()
        //   .resetToken()
        //   .then(() => {
        //     location.reload()
        //   })
      } else {
        ToastUtil.error(msg || '系统出错')
      }
    }
    return Promise.reject(error.message)
  }
)

// 导出 axios 实例
// export default service

export default {
  service,
  /**
   * get方法，对应get请求
   * @param {String} url [请求的url地址]
   * @param {Object} params [请求时携带的参数]
   */
  get<T>(url: string, params: any): Promise<ResponseData<T>> {
    return new Promise((resolve, reject) => {
      service
        .get(url, {
          params,
        })
        .then((res) => {
          resolve(res as unknown as ResponseData<T>)
        })
        .catch((err: AxiosError) => {
          reject(err)
        })
    })
  },
  /**
   * post方法，content-type为application/x-www-form-urlencoded
   * @param {String} url [请求的url地址]
   * @param {Object} params [请求时携带的参数]
   * @param {Object} config [请求时携带的config]
   */
  post<T>(
    url: string,
    params: any,
    config: AxiosRequestConfig = {
      headers: {
        'content-type': 'application/x-www-form-urlencoded;charset=UTF-8',
      },
    }
  ): Promise<ResponseData<T>> {
    return new Promise((resolve, reject) => {
      service
        .post(
          url,
          qs.stringify(params, {
            arrayFormat: 'repeat',
          }),
          config
        )
        .then((res) => {
          resolve(res as unknown as ResponseData<T>)
        })
        .catch((err: AxiosError) => {
          reject(err)
        })
    })
  },
  /**
   * post方法,content-type为application/json
   * @param {String} url [请求的url地址]
   * @param {Object} params [请求时携带的参数]
   * @param {Object} config [请求时携带的config]
   */
  postJson<T>(
    url: string,
    params: any,
    config: AxiosRequestConfig = {
      headers: { 'content-type': 'application/json;charset=UTF-8' },
    }
  ): Promise<ResponseData<T>> {
    return new Promise((resolve, reject) => {
      service
        .post(url, params, config)
        .then((res) => {
          resolve(res as unknown as ResponseData<T>)
        })
        .catch((err: AxiosError) => {
          reject(err)
        })
    })
  },
  /**
   * post方法,content-type为multipart/form-data
   * @param {String} url [请求的url地址]
   * @param {Object} params [请求时携带的参数]
   * @param {Object} config [请求时携带的config]
   */
  postFile<T>(
    url: string,
    params: any,
    cancelCallback?: (cancel: () => void) => void,
    config = { headers: { 'content-type': 'multipart/form-data' } }
  ): Promise<T> {
    const source = axios.CancelToken.source()

    if (cancelCallback) {
      cancelCallback(() => {
        source.cancel('请求被用户取消')
        console.log('执行了取消请求')
      })
    }

    return new Promise((resolve, reject) => {
      service
        .post(url, params, { ...config, cancelToken: source.token })
        .then((res) => {
          resolve(res as unknown as T)
        })
        .catch((err: AxiosError) => {
          reject(err)
        })
    })
  },
}
