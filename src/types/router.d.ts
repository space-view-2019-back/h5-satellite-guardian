import 'vue-router'

declare module 'vue-router' {
  // https://router.vuejs.org/zh/guide/advanced/meta.html#typescript
  // 可以通过扩展 RouteMeta 接口来输入 meta 字段
  interface RouteMeta {
    /**
     * 菜单名称
     * @example 'Dashboard'
     */
    title?: string

    /**
     * 菜单图标
     * @example 'el-icon-edit'
     */
    icon?: string

    /**
     * 图标大小
     * @example '14px'
     */
    iconSize?: string

    /**
     * 是否隐藏菜单项
     * true 隐藏, false 显示
     * @default false
     */
    hidden?: boolean

    /**
     * 始终显示父级菜单，即使只有一个子菜单
     * true 显示父级菜单, false 隐藏父级菜单，显示唯一子节点
     * @default false
     */
    alwaysShow?: boolean

    /**
     * 是否固定在页签上
     * true 固定, false 不固定
     * @default false
     */
    affix?: boolean

    /**
     * 是否缓存页面
     * true 缓存, false 不缓存
     * @default false
     */
    keepAlive?: boolean

    /**
     * 是为数据平台页面（默认为false）
     * true 是, false 否
     * @default false
     */
    isDataPlatform?: boolean
  }
}
