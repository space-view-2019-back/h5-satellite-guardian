import objectUtil from '@/utils/objectUtil'

/**
 * 将 Date 转化为指定格式的String
 *  月(M)、日(d)、小时(h)、分(m)、秒(s)、季度(q) 可以用 1-2 个占位符，
 *  年(y)可以用 1-4 个占位符，毫秒(S)只能用 1 个占位符(是 1-3 位的数字)
 * 例子：
 *  (new Date()).Format("yyyy-MM-dd HH:mm:ss.S") ==> 2006-07-02 08:09:04.423
 *  (new Date()).Format("yyyy-M-d H:m:s.S")      ==> 2006-7-2 8:9:4.18
 */

export function format(date: Date, format: string) {
  const o = {
    'M+': date.getMonth() + 1, // 月份
    'd+': date.getDate(), // 日
    'H+': date.getHours(), // 小时
    'm+': date.getMinutes(), // 分
    's+': date.getSeconds(), // 秒
    'q+': Math.floor((date.getMonth() + 3) / 3), // 季度
    S: date.getMilliseconds(), // 毫秒
  }
  if (/(y+)/.test(format)) {
    format = format.replace(
      RegExp.$1,
      (date.getFullYear() + '').substr(4 - RegExp.$1.length)
    )
  }
  for (const k in o) {
    if (new RegExp('(' + k + ')').test(format)) {
      format = format.replace(
        RegExp.$1,
        // @ts-ignore
        RegExp.$1.length === 1 ? o[k] : ('00' + o[k]).substr(('' + o[k]).length)
      )
    }
  }
  return format
}

/**
 * 加n天
 */
export const plusDay = (date: string | number, dayToPlus: number) => {
  let cloneDate: any = new Date(objectUtil.deepClone(date))
  cloneDate = cloneDate.setDate(cloneDate.getDate() + dayToPlus)
  return new Date(cloneDate)
}

// addHours(时间对象, 追加的小时数) 方法
export const addHours = (dateTime: Date, hours: number) => {
  if (dateTime instanceof Date) {
    if (isNaN(hours)) {
      hours = 0
    }
    const laterTimestamp = dateTime.setHours(
      dateTime.getHours() + parseInt(`${hours}`)
    )
    return new Date(laterTimestamp)
  } else {
    return null
  }
}
