export const chartOptions = {
  color: [
    '#03045e',
    '#023e8a',
    '#0077b6',
    '#00b4d8',
    '#48cae4',
    '#8aebff',
    '#caf0f8',
  ],
  grid: {
    top: '30%',
    left: '0.5%',
    right: '3%',
    bottom: '2%',
    containLabel: true,
  },
  yAxis: {
    type: 'value',
    splitLine: {
      show: false,
    },
    axisLabel: {
      color: '#fff',
    },
  },
  xAxis: {
    type: 'category',
    data: [''],
  },
  legend: {
    top: 10,
    icon: 'circle',
    textStyle: {
      color: '#fff',
      fontSize: 12,
    },
  },
  title: {
    text: '',
    subtext: '',
    top: '3%',
    left: '1%',
    textStyle: {
      color: '#ffffff',
      fontSize: 14,
    },
    subtextStyle: {
      color: '#b8c0cc',
      fontSize: 12,
    },
  },
}

export const chartLoading = {
  text: 'loading',
  color: '#a9dfd8',
  textColor: '#fff',
  maskColor: 'rgba(000, 000, 000, 0.1)',
  zlevel: 0,
  // 字体大小。从 `v4.8.0` 开始支持。
  fontSize: 12,
  // 是否显示旋转动画（spinner）。从 `v4.8.0` 开始支持。
  showSpinner: true,
  // 旋转动画（spinner）的半径。从 `v4.8.0` 开始支持。
  spinnerRadius: 10,
  // 旋转动画（spinner）的线宽。从 `v4.8.0` 开始支持。
  lineWidth: 5,
  // 字体粗细。从 `v5.0.1` 开始支持。
  fontWeight: 'normal',
  // 字体风格。从 `v5.0.1` 开始支持。
  fontStyle: 'normal',
  // 字体系列。从 `v5.0.1` 开始支持。
  fontFamily: 'sans-serif',
}
