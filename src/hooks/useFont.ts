export const useFont = () => {
  /**
   * 根据屏幕设置不同的基础字体，2k及以上分辨率屏幕设置MiSans，其他的设置微软雅黑
   */
  function setFontBasedOnResolution() {
    const width = window.screen.width
    document.body.classList.remove('MiSans', 'microsoft-yahei')
    if (width >= 2560) {
      document.body.classList.add('MiSans')
    } else {
      document.body.classList.add('microsoft-yahei')
    }
  }
  return {
    setFontBasedOnResolution,
  }
}
