import { TOKEN_KEY } from '@/enums/CacheEnum'
import { getUUID } from '@/utils/globalFunction'
import { sleep } from '@/utils/threadUtil'
import { defineStore } from 'pinia'
import SnowflakeId from 'snowflake-id'

export const useWebSocketStore = defineStore('webSocketStore', {
  state: () => ({
    socketId: new SnowflakeId().generate() as string,
    socket: null as WebSocket | null,
    heartbeatInterval: null as number | null,
  }),
  actions: {
    /**
     * 初始化WebSocket连接
     * 如果已经存在连接则关闭当前连接并重新建立新的连接
     * 设置消息、打开、错误和关闭的处理函数
     * 启动心跳检测
     */
    async connect(): Promise<void> {
      console.log(`ws > 正在初始化Websocket!`)
      if (this.socket) {
        return
      }
      const hasToken = localStorage.getItem(TOKEN_KEY)
      // const url: string = `${import.meta.env.VITE_APP_WEBSOCKET_URL}${hasToken}/${this.socketId}`
      const Secure = import.meta.env.VITE_APP_WEBSOCKET_URL.includes(
        'qxsjcloud'
      )
        ? 'wss'
        : 'ws'

      const url: string = `${Secure}://${import.meta.env.VITE_APP_WEBSOCKET_URL}/infoWebSocket/${getUUID()}/${hasToken}`
      this.socket = new WebSocket(url)
      this.socket.onmessage = this.onMessage
      this.socket.onopen = this.onOpen
      this.socket.onerror = this.onError
      this.socket.onclose = this.onClose
    },
    /**
     * WebSocket打开连接时的回调函数
     */
    onOpen(): void {
      console.log(`ws > 服务器连接成功!`)
      // this.startHeartbeat()
    },
    /**
     * WebSocket连接错误时的回调函数
     */
    async onError(): Promise<void> {
      this.socket = null
      console.log(`ws > 服务器连接失败!`)
    },
    /**
     * WebSocket接收到消息时的回调函数
     * @param {MessageEvent} e - 接收到的消息事件
     */
    onMessage(e: any): void {
      const message = e.data
      console.log(message, 'message')

      // console.log(`ws > 收到服务器消息${message}`)
      if (!message || typeof message !== 'string') {
        return
      }
      /* 正常字符串消息处理 */
    },
    /**
     * WebSocket关闭连接时的回调函数
     */
    async onClose(): Promise<void> {
      this.socket = null
      console.log(`ws > 服务器断开连接!`)

      // 清除心跳定时器
      this.stopHeartbeat()

      // 判断是否需要重连（用户退出不再重连）
      const hasToken = localStorage.getItem(TOKEN_KEY)
      if (!hasToken) {
        console.log(`ws > 用户登出行为，不进行重连!`)
        return
      }

      // 等待一段时间后重连
      await sleep(500)
      console.log(`ws > 检测到与服务器断开连接，即将进行重连!`)
      await this.connect()
    },
    /**
     * 发送消息到WebSocket服务器
     * 如果WebSocket未连接则重新初始化连接
     * @param {any} message - 发送的消息
     */
    async send(message: any): Promise<void> {
      if (!this.socket) {
        await this.connect()
      }
      if (typeof message === 'string') {
        console.log(`ws > send函数不支持传入字符串!`)
        return
      }
      try {
        const readyState = this.socket?.readyState
        if (this.socket && readyState === WebSocket.OPEN) {
          // 注入唯一id到消息体中
          message.connectionId = this.socketId
          // 发送消息到Websocket服务器
          this.socket.send(JSON.stringify(message))
          // console.log(`ws > 发送消息${message}!`)
        } else if (this.socket && readyState === WebSocket.CONNECTING) {
          // 等待连接完成
          console.log(`ws > 正在创建连接，消息发送等待中...`)
          await sleep(400)
          await this.send(message)
        }
      } catch (e) {
        console.log(e)
      }
    },
    /**
     * 关闭WebSocket连接
     * 如果WebSocket对象为空则直接返回
     * 如果当前状态为已连接或连接中才进行关闭
     */
    close(): void {
      // 清除心跳定时器
      this.stopHeartbeat()

      console.log(`ws > 客户端主动断开连接!`)
      /* 对象为空直接return */
      if (!this.socket) {
        return
      }

      /* 当前状态为已连接或连接中才进行close */
      const readyState = this.socket.readyState
      if (
        readyState === WebSocket.OPEN ||
        readyState === WebSocket.CONNECTING
      ) {
        this.socket.close()
      }

      /* 置空对象 */
      this.socket = null
    },
    /**
     * 启动WebSocket连接的心跳
     * 每2秒发送一次心跳消息
     */
    startHeartbeat(): void {
      if (this.heartbeatInterval) {
        clearInterval(this.heartbeatInterval as number)
      }

      this.heartbeatInterval = window.setInterval(async () => {
        if (this.socket && this.socket.readyState === WebSocket.OPEN) {
          try {
            // await this.send({
            //   type: SendMessageTypeEnum.PING,
            // })
          } catch (error) {
            console.error('发送心跳消息失败：', error)
          }
        } else {
          this.stopHeartbeat()
        }
      }, 2000)
    },
    /**
     * 停止WebSocket连接的心跳
     */
    stopHeartbeat(): void {
      if (this.heartbeatInterval) {
        clearInterval(this.heartbeatInterval as number)
        this.heartbeatInterval = null
      }
    },
  },
})
