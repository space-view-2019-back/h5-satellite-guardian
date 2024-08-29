export const statusTypes = [
  { label: '等待推送', code: '0' },
  { label: '推送中', code: '1' },
  { label: '推送成功', code: '2' },
  { label: '推送失败', code: '3' },
]

export const pushChannels = [
  { label: '船讯网', code: '1' },
  { label: '瓯海星', code: '2' },
]

export const sourceTypes = [
  { label: '23所', code: '1' },
  { label: 'TM数传', code: '2' },
  { label: 'DFH文件扫描', code: '3' },
  { label: '数据补录', code: '4' },
]

export const getSourceTypeLabel = (code: string) => {
  return sourceTypes.find((item) => item.code == String(code))?.label || '-'
}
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
