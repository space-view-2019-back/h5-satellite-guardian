export type ShipSubType = Pick<
  ShipType,
  'name' | 'id' | 'checked' | 'description'
>

export interface ShipType {
  name: string
  id: string | number
  color: string
  checked: boolean
  indeterminate?: boolean
  description?: string
  children: ShipSubType[]
}

export function useShipTypes() {
  const shipTypeTree = ref<Array<ShipType>>([
    {
      name: '货船',
      id: '70,71,72,73,74,75,76,77,78,79',
      color: '#90ee90',
      checked: false,
      indeterminate: false,
      children: [
        {
          name: '一般货船',
          id: '70',
          checked: false,
          description:
            '一般货船：适用于各种类型的货物运输，包括散货、杂货等，通常不专门针对某种特定类型的货物。',
        },
        {
          name: '严重危险货物A类货船',
          id: '71',
          checked: false,
          description:
            '危险货物A类：运输A类危险货物的货船，通常包括爆炸品、高度易燃物等。',
        },
        {
          name: '一般危险货物B类货船',
          id: '72',
          checked: false,
          description:
            '危险货物B类：运输B类危险货物的货船，通常包括有毒物质、易燃液体等。',
        },
        {
          name: '轻度危险货物C类货船',
          id: '73',
          checked: false,
          description:
            '危险货物C类：运输C类危险货物的货船，通常包括腐蚀性物质、毒性较低的物质等。',
        },
        {
          name: '轻微危险货物D类货船',
          id: '74',
          checked: false,
          description:
            '危险货物D类：运输D类危险货物的货船，通常包括危险性最低的物质，如某些化学品、工业原料等。',
        },
      ],
    },
    {
      name: '客船',
      id: '60,61,62,63,64,65,66,67,68,69',
      color: '#197aff',
      checked: false,
      description:
        '客船、内河客船、内河渡船、浮动酒店、渡船、滚装客船、住宿船、住宿驳船、住宿自升平台、住宿船、客运登陆艇、水上住宅、住宿平台、气垫客船、气垫滚装客船',
      children: [],
    },
    {
      name: '油轮',
      id: '80,81,82,83,84,85,86,87,88,89',
      color: '#8fbab5',
      checked: false,
      indeterminate: false,
      children: [
        {
          name: '一般油轮',
          id: 80,
          checked: false,
          description:
            '一般油轮：适用于运输各种类型的液体货物，包括原油、成品油、化学品等，通常不专门针对某种特定类型的液体货物。',
        },
        {
          name: '严重危险货物A类油轮',
          id: 81,
          checked: false,
          description:
            '危险货物A类油轮：运输A类危险液体货物的油轮，通常包括高度易燃或爆炸性的液体，例如原油或液化石油气（LPG）。',
        },
        {
          name: '一般危险货物B类油轮',
          id: 82,
          checked: false,
          description:
            '危险货物B类油轮：运输B类危险液体货物的油轮，通常包括有毒的或易燃的液体，例如苯或甲醇。',
        },
        {
          name: '轻度危险货物C类油轮',
          id: 83,
          checked: false,
          description:
            '危险货物C类油轮：运输C类危险液体货物的油轮，通常包括腐蚀性或其他有害化学品，例如某些酸或碱液。',
        },
        {
          name: '轻微危险货物D类油轮',
          id: 84,
          checked: false,
          description:
            '危险货物D类油轮：运输D类危险液体货物的油轮，通常包括危险性较低的液体，例如某些工业化学品或生物燃料。',
        },
      ],
    },
    {
      name: '地翼',
      id: '20,21,22,23,24,25,26,27,28',
      color: '#4cfa9d',
      checked: false,
      description: '利用翼地效应飞行的船只，包括各种类型的WIG船。',
      children: [],
    },
    {
      name: '娱乐用途船',
      id: '37',
      color: '#E33AFF',
      checked: false,
      description: `游艇、博物馆船、展览船、浮动酒店/餐厅、剧院船`,
      children: [],
    },
    {
      name: '高速船',
      id: '40,41,42,43,44,45,46,47,48,49',
      color: '#FFCE1F',
      checked: false,
      description: '水翼船、气垫船',
      children: [],
    },
    {
      name: '帆船',
      id: '36',
      color: '#6484F0',
      checked: false,
      children: [],
    },
    {
      name: '特殊类型船',
      id: '33,34,35,50,53,54,55,56,57,58,59',
      color: '#26F5F5',
      checked: false,
      children: [
        {
          id: '33',
          name: '挖泥船',
          checked: false,
          description:
            '吸式抓斗挖泥船、挖泥船、钻探船、抓斗抓斗挖泥船、抓斗挖泥船、吸沙挖泥船、自航绞吸挖泥船、绞刀吸泥船、绞吸抓斗挖泥船、吸泥船、斗式挖泥船、拖吸抓斗挖泥船、拖吸挖泥船、内河挖泥船、钻井平台、斗链挖泥船、钻井驳船、斗式抓斗挖泥船、斗式挖泥驳船、斗轮吸泥船、挖泥驳船、反铲挖泥船、吸泥驳船、水射流挖泥驳船、抓斗挖泥驳船、海带挖泥船',
        },
        {
          id: '34',
          name: '潜水船',
          checked: false,
          description: '潜水作业船',
        },
        {
          id: '35',
          name: '军事行动船',
          checked: false,
          description:
            '海军/海军辅助船、海军辅助拖船、后勤海军舰船、猎雷舰、扫雷舰、作战舰船、指挥舰、海军打捞船、鱼雷回收船、海军研究船、海军巡逻船、运兵船、雷达船',
        },
        {
          id: '50',
          name: '引航船',
          checked: false,
          description:
            '引航船主要用于运送引航员到大船上，帮助船只安全进出港口或通过狭窄水域。它的主要特点是高机动性和快速反应能力，能够在港口和近海区域灵活操作。',
        },
        {
          id: '53',
          name: '港口服务船',
          checked: false,
          description:
            '港口服务船，其主要任务是为港口和码头提供各种服务。包括辅助船、船员船、引航船、供应辅助船',
        },
        {
          id: '54',
          name: '污染防护船',
          checked: false,
          description: ' 污染控制船',
        },
        {
          id: '55',
          name: '执法部门船',
          checked: false,
          description: '巡逻船',
        },
        {
          id: '56',
          name: '本地区域活动船',
          checked: false,
          description:
            '常指在特定区域或近海水域运营的小型船只。其主要特点和用途包括： 区域性运营：主要在特定的港口、河流、湖泊或近海区域内活动，不进行远洋航行。 多功能性：这些船只可以执行多种任务，包括短途运输、渔业作业、观光旅游、港口作业支援等。 灵活机动：由于在狭窄或复杂水域内活动较多，通常设计得非常灵活，便于操控。 具体的功能和任务会因船只的设计和用途而有所不同，但总体上是指那些用于本地或区域性活动的船只。',
        },
        {
          id: '57',
          name: '专业用途本地区域活动船',
          checked: false,
          description:
            '可能在定义上更具体，某些地方可能将其用于特定类型的本地船只，例如水上出租车、小型渡轮等。 区域性运营：同样在特定水域内活动，但可能有更明确的运营区域或任务。 专业化：可能设计用于特定用途，具有特殊设备或功能，例如水上救援、环境监测等。 总结来说，编号56和编号57的本地区域活动船在大多数情况下会有相似的特性和用途，但具体的分类和定义可能会因不同地区的法规和标准而有所差异。编号56可能更泛指各种本地运营的小型船只，而编号57可能具有更专业或特定的用途。',
        },
        {
          id: '58',
          name: '医疗运输船',
          checked: false,
          description: '医院船',
        },
        {
          id: '59',
          name: '其他特殊类型船',
          checked: false,
          description:
            '包括：多用途海上船舶、驳船运输船、重型起重船、特殊用途船、维修船、铺管船、废物处理船、供应船、训练船、浮动储存/生产船、电台船、研究/测量船、修理船、支援船、消防牵引拖船、登陆艇、浮动起重机、消防/供应船、捕鲸船、多用途船、清洗油箱船、采矿船、消防船、明轮船、锚处理船、核燃料运输船、污泥运输船、鲸鱼工厂船、工用船、工作船、平台、任务船、布设浮标船、油井刺激船、机动耙吸挖泥船、铺缆船、锚处理/消防船、起重船、内河供应船、海上供应船、沟槽支援船、海上施工自升平台、打桩船、补给船、施工支援船、铺管起重船、起重驳船、工作浮筒、生产测试船、浮动剪式起重机、系泊船、潜水支援平台、支援自升平台、封油船、转运船、浮动连接桥、起重自升平台、泵站平台、气垫船、发电站船、供应自升平台、雷达平台、夹层启动浮筒、铺管平台、管道埋设船、气垫巡逻船、气垫工作船、珍珠贝运输船、蒸汽供应浮筒、焚烧炉、自升驳船、海水淡化浮筒、粮食提升浮筒',
        },
      ],
    },
    {
      name: '拖船',
      id: '31,32,52',
      color: '#F34D6A',
      checked: false,
      children: [
        {
          id: '31,32',
          name: '拖船',
          checked: false,
          description:
            '这一类型的拖船通常是用于一般的拖曳任务。它们的主要功能是拖曳其他船只或物体。包括：拖船、拖船/供应船、拖船/消防船、拖船、拖船/引航船、锚处理打捞拖船、拖推船、拖船/破冰船、牵引拖船、拖船/支援船、铰接推进拖船',
        },
        {
          id: '52',
          name: '多功能拖船',
          checked: false,
          description:
            '这一类型的拖船一般是用于港口和近海的多功能拖船，适用于包括但不限于拖曳、引航和支援等任务，可能配备有额外的设备如消防设备、破冰功能等，以适应各种复杂的作业环境。包括：破冰船、内河拖船、推进拖船',
        },
      ],
    },
    {
      name: '渔船',
      id: '30',
      color: '#F7997C',
      checked: false,
      description:
        '渔船、拖网渔船、渔业保护/研究船、鱼类运输船、鱼类加工船、工厂拖网渔船、鱼类储存驳船、渔业研究船、渔业巡逻船、渔业支援船',
      children: [],
    },
    {
      name: '搜寻救援船',
      id: '29,51',
      color: '#FF3125',
      checked: false,
      children: [
        {
          id: '29',
          name: '飞机搜救船',
          checked: false,
        },
        {
          id: '51',
          name: '搜寻救援船',
          checked: false,
          description: '打捞/救援船、海上安全船、备用安全船',
        },
      ],
    },
  ])

  /**
   * 勾选船舶事件
   */
  function onShipTypeChange(level: number, index: number) {
    if (level === 1) {
      shipTypeTree.value[index].indeterminate = false
      shipTypeTree.value[index].children.forEach((item) => {
        item.checked = shipTypeTree.value[index].checked
      })
    } else if (level === 2) {
      const checkedCount = shipTypeTree.value[index].children.filter(
        (item) => item.checked
      ).length
      shipTypeTree.value[index].checked =
        checkedCount === shipTypeTree.value[index].children.length
      shipTypeTree.value[index].indeterminate =
        checkedCount > 0 &&
        checkedCount < shipTypeTree.value[index].children.length
    }
  }

  /**
   * 类型映射表
   */
  const idShipLabelMap: Record<string, string> = {
    0: '不可用',
    20: '地翼',
    21: '地翼A',
    22: '地翼B',
    23: '地翼C',
    24: '地翼D',
    30: '渔船',
    31: '牵引',
    32: '大牵引',
    33: '疏浚船',
    34: '潜水船',
    35: '军用船',
    36: '帆船',
    37: '游船',
    40: '高速船',
    41: '高速船A',
    42: '高速船B',
    43: '高速船C',
    44: '高速船D',
    50: '引航船',
    51: '搜救船',
    52: '拖轮',
    53: '港口转驳船',
    54: '防污染船',
    55: '执法船',
    56: '备用本地船舶1',
    57: '备用本地船舶2',
    58: '医疗船',
    59: '18号货船',
    60: '客船',
    61: '客船A',
    62: '客船B',
    63: '客船C',
    64: '客船D',
    65: '客船1',
    66: '客船2',
    67: '客船3',
    68: '客船4',
    69: '客船-未分类',
    70: '货船',
    71: '货船A',
    72: '货船B',
    73: '货船C',
    74: '货船D',
    75: '货船1',
    76: '货船2',
    77: '货船3',
    78: '货船4',
    79: '货船-未分类',
    80: '油轮',
    81: '油轮A',
    82: '油轮B',
    83: '油轮C',
    84: '油轮D',
    85: '油轮1',
    86: '油轮2',
    87: '油轮3',
    88: '油轮4',
    89: '油轮-未分类',
    90: '其他',
    91: '其他A',
    92: '其他B',
    93: '其他C',
    94: '其他D',
    95: '其他1',
    96: '其他2',
    97: '其他3',
    98: '其他4',
    99: '其他-未分类',
  }

  /**
   * 根据船舶类型，获取类型描述（大类）
   */
  const shipTypeDesc = (shipType: number) => {
    if (shipType >= 20 && shipType <= 28) {
      return '翼地效应船'
    } else if (shipType === 30) {
      return '渔船'
    } else if ([31, 32, 52].includes(shipType)) {
      return '拖船'
    } else if (shipType >= 40 && shipType <= 49) {
      return '高速船'
    } else if (
      [33, 34, 35, 50, 53, 54, 55, 56, 57, 58, 59].includes(shipType)
    ) {
      return '特殊类型船'
    } else if ([29, 51].includes(shipType)) {
      return '搜寻救援船'
    } else if (shipType === 37) {
      return '娱乐用途船'
    } else if (shipType >= 60 && shipType <= 69) {
      return '客船'
    } else if (shipType >= 70 && shipType <= 79) {
      return '货船'
    } else if (shipType >= 80 && shipType <= 89) {
      return '油轮'
    } else {
      return '货船'
    }
  }

  /**
   * 根据船舶类型，获取符号颜色（大类）
   */
  const getShipTypeColor = (shipType: number) => {
    if (shipType >= 20 && shipType <= 28) {
      return '#4CFA9D'
    } else if (shipType === 30) {
      return '#F7997C'
    } else if ([31, 32, 52].includes(shipType)) {
      return '#F34D6A'
    } else if (shipType >= 40 && shipType <= 49) {
      return '#FFCE1F'
    } else if (
      [33, 34, 35, 50, 53, 54, 55, 56, 57, 58, 59].includes(shipType)
    ) {
      return '#26F5F5'
    } else if ([29, 51].includes(shipType)) {
      return '#FF3125'
    } else if (shipType === 37) {
      return '#E33AFF'
    } else if (shipType >= 60 && shipType <= 69) {
      return '#197AFF'
    } else if (shipType >= 70 && shipType <= 79) {
      return '#90EE90'
    } else if (shipType >= 80 && shipType <= 89) {
      return '#A9DFD8'
    } else {
      return '#90EE90'
    }
  }

  return {
    shipTypeTree,
    onShipTypeChange,
    idShipLabelMap,
    shipTypeDesc,
    getShipTypeColor,
  }
}
