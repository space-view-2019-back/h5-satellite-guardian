class ToastUtil {
  static toast: any

  /**
   * 初始化Toast实例。
   *
   * @param toastInstance PrimeVue的useToast实例
   */
  static init(toastInstance: any) {
    ToastUtil.toast = toastInstance
  }

  /**
   * 显示文字消息提示。
   *
   * @param message 要显示的消息内容
   * @param summary 消息摘要，默认为'信息'
   * @param duration 消息显示的持续时间（以毫秒为单位），默认为3000毫秒
   * @param closable 是否可以手动关闭消息提示，false表示不可关闭，默认为false
   */
  static info(
    message: string,
    summary: string = '信息',
    duration: number = 3000,
    closable: boolean = false
  ) {
    ToastUtil.toast.add({
      severity: 'info',
      summary: summary,
      detail: message,
      life: duration,
      closable: closable,
    })
  }

  /**
   * 显示成功消息提示。
   *
   * @param message 要显示的消息内容
   * @param summary 消息摘要，默认为'成功'
   * @param duration 消息显示的持续时间（以毫秒为单位），默认为3000毫秒
   * @param closable 是否可以手动关闭消息提示，false表示不可关闭，默认为false
   */
  static success(
    message: string,
    summary: string = '成功',
    duration: number = 3000,
    closable: boolean = false
  ) {
    ToastUtil.toast.add({
      severity: 'success',
      summary: summary,
      detail: message,
      life: duration,
      closable: closable,
    })
  }

  /**
   * 显示错误消息提示。
   *
   * @param message 要显示的消息内容
   * @param summary 消息摘要，默认为'错误'
   * @param duration 消息显示的持续时间（以毫秒为单位），默认为3000毫秒
   * @param closable 是否可以手动关闭消息提示，false表示不可关闭，默认为false
   */
  static error(
    message: string,
    summary: string = '错误',
    duration: number = 3000,
    closable: boolean = false
  ) {
    ToastUtil.toast.add({
      severity: 'error',
      summary: summary,
      detail: message,
      life: duration,
      closable: closable,
    })
  }
}

export default ToastUtil
