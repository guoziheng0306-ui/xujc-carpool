import { CarpoolTrip, CurrentUser, DriverProfile, FilterCategory } from './types';

export const DEMO_FEMALE_USER: CurrentUser = {
  id: 'demo-female-lin',
  name: '林同学',
  studentId: 'ART23056',
  gender: 'female',
  college: '设艺院',
  wechatId: 'lin_xujc23',
  password: '123456',
  completedTripsCount: 16,
  savedMoney: 342,
  avatar: {
    id: 'demo-female-lin',
    label: '林',
    bgClass: 'bg-rose-100',
    textClass: 'text-rose-700',
  },
};

export const DEMO_MALE_USER: CurrentUser = {
  id: 'demo-male-chen',
  name: '陈同学',
  studentId: 'SWE23098',
  gender: 'male',
  college: '信息院',
  wechatId: 'chen_xujc23',
  password: '123456',
  completedTripsCount: 18,
  savedMoney: 386,
  avatar: {
    id: 'demo-male-chen',
    label: '陈',
    bgClass: 'bg-emerald-100',
    textClass: 'text-emerald-700',
  },
};

export const STANDARD_VERIFICATIONS: string[] = [
  '学号 / 实名认证已通过',
  '机动车驾驶证已核验',
  '车辆行驶证已核验',
  '发车前人脸识别通过',
  '无安全投诉记录',
];

export const FILTER_CATEGORIES: FilterCategory[] = [
  '全部',
  '漳州港码头',
  '厦门岛内',
  '漳州站',
  '厦门北站/机场',
  '返校',
];

export const INITIAL_TRIPS: CarpoolTrip[] = [
  {
    id: 'trip-201',
    from: '嘉庚北门',
    to: '漳州港码头',
    dateLabel: '今天',
    rawDate: '2026-12-15',
    time: '14:30',
    totalSeats: 4,
    currentSeats: 3,
    pricePerPerson: 5,
    hostName: '阿哲',
    hostCollege: '机电院',
    wechatId: 'xujc_azhe88',
    tags: ['急拼', 'AA制'],
    categories: ['漳州港码头'],
    note: '赶 14:45 快艇去厦门第一码头，北门保安亭旁即走',
    passengers: [
      { id: 'p1', label: '哲', bgClass: 'bg-sky-100', textClass: 'text-sky-700' },
      { id: 'p2', label: '凯', bgClass: 'bg-indigo-100', textClass: 'text-indigo-700' },
      { id: 'p3', label: '铭', bgClass: 'bg-amber-100', textClass: 'text-amber-700' },
    ],
    driver: {
      id: 'drv-azhe',
      name: '阿哲',
      gender: 'male',
      avatar: { id: 'drv-azhe', label: '哲', bgClass: 'bg-sky-100', textClass: 'text-sky-700' },
      identityTag: '嘉庚认证车主',
      carModel: '银灰色 广汽埃安 AION S',
      plateNumber: '闽E·***51',
      completedOrders: 92,
      positiveRate: '99.2%',
      drivingYears: 3,
      verifications: STANDARD_VERIFICATIONS,
      reviews: [
        {
          id: 'r101',
          author: '张*宇',
          college: '信息院',
          date: '3天前',
          rating: 5,
          content: '学长掐点特别准，北门上车8分钟就到码头买票上船了！',
        },
        {
          id: 'r102',
          author: '刘*源',
          college: '机电院',
          date: '上周',
          rating: 5,
          content: '车内很整洁，空调温度舒服，AA车费透明实在。',
        },
      ],
    },
    joinedUserIds: [],
    createdAt: 1700000800,
  },
  {
    id: 'trip-202',
    from: '凌云园区',
    to: '漳州站',
    dateLabel: '今天',
    rawDate: '2026-12-15',
    time: '15:10',
    totalSeats: 4,
    currentSeats: 2,
    pricePerPerson: 20,
    hostName: '林小鹿',
    hostCollege: '设艺院',
    wechatId: 'deer_lin2026',
    tags: ['仅限女生', '可微调时间'],
    categories: ['漳州站'],
    note: '周末动车回家，凌云三号楼下快递点集合，可帮女生提行李箱',
    passengers: [
      { id: 'p4', label: '鹿', bgClass: 'bg-rose-100', textClass: 'text-rose-700' },
      { id: 'p5', label: '晴', bgClass: 'bg-pink-100', textClass: 'text-pink-700' },
    ],
    driver: {
      id: 'drv-xiaolu',
      name: '林小鹿',
      gender: 'female',
      avatar: { id: 'drv-xiaolu', label: '鹿', bgClass: 'bg-rose-100', textClass: 'text-rose-700' },
      identityTag: '嘉庚认证女车主',
      carModel: '奶白色 比亚迪海豚',
      plateNumber: '闽E·***88',
      completedOrders: 86,
      positiveRate: '99.8%',
      drivingYears: 4,
      verifications: STANDARD_VERIFICATIONS,
      reviews: [
        {
          id: 'r201',
          author: '陈*琪',
          college: '会计系',
          date: '昨天',
          rating: 5,
          content: '学姐开车特别稳，车里香香的，还顺路把我送到园区楼下！',
        },
        {
          id: 'r202',
          author: '郑*涵',
          college: '人文院',
          date: '5天前',
          rating: 5,
          content: '全车都是嘉庚女生很有安全感，路上聊得超开心～',
        },
        {
          id: 'r203',
          author: '吴*欣',
          college: '设艺院',
          date: '上周',
          rating: 5,
          content: '准时出发不绕路，还贴心准备了纸巾和充电线。',
        },
      ],
    },
    joinedUserIds: [],
    createdAt: 1700000700,
  },
  {
    id: 'trip-203',
    from: '嘉庚南门',
    to: '厦门高崎机场 T4',
    dateLabel: '明天',
    rawDate: '2026-12-16',
    time: '09:15',
    totalSeats: 3,
    currentSeats: 2,
    pricePerPerson: 45,
    hostName: 'Kevin',
    hostCollege: '国商院',
    wechatId: 'kevin_ib24',
    tags: ['大件行李', 'AA制'],
    categories: ['厦门北站/机场', '厦门岛内'],
    note: '走厦漳大桥直达高崎 T4 出发层，后备箱还能放一个 24 寸行李箱',
    passengers: [
      { id: 'p6', label: 'K', bgClass: 'bg-teal-100', textClass: 'text-teal-700' },
      { id: 'p7', label: '悦', bgClass: 'bg-violet-100', textClass: 'text-violet-700' },
    ],
    driver: {
      id: 'drv-kevin',
      name: 'Kevin',
      gender: 'male',
      avatar: { id: 'drv-kevin', label: 'K', bgClass: 'bg-teal-100', textClass: 'text-teal-700' },
      identityTag: '校友车主',
      carModel: '深空灰 特斯拉 Model Y',
      plateNumber: '闽D·***37',
      completedOrders: 115,
      positiveRate: '99.4%',
      drivingYears: 5,
      verifications: STANDARD_VERIFICATIONS,
      reviews: [
        {
          id: 'r301',
          author: '黄*豪',
          college: '国商院',
          date: '2天前',
          rating: 5,
          content: '后备箱空间超大，两个大箱子轻松装下，高速一路很稳。',
        },
        {
          id: 'r302',
          author: '林*哲',
          college: '建筑系',
          date: '1周前',
          rating: 5,
          content: '比自己打专车去机场省了一半多，准点到达航站楼。',
        },
      ],
    },
    joinedUserIds: [],
    createdAt: 1700000600,
  },
  {
    id: 'trip-204',
    from: '嘉庚北门',
    to: '漳州港码头',
    dateLabel: '今天',
    rawDate: '2026-12-15',
    time: '16:40',
    totalSeats: 4,
    currentSeats: 2,
    pricePerPerson: 5,
    hostName: '陈雅琴姐',
    hostCollege: '认证车队',
    wechatId: 'yaqin_port66',
    tags: ['AA制', '可微调时间'],
    categories: ['漳州港码头'],
    note: '常驻学校北门—码头专线女司机，衔接 17:00 快艇，满员即发',
    passengers: [
      { id: 'p20', label: '雅', bgClass: 'bg-rose-100', textClass: 'text-rose-700' },
      { id: 'p21', label: '宁', bgClass: 'bg-sky-100', textClass: 'text-sky-700' },
    ],
    driver: {
      id: 'drv-yaqin',
      name: '陈雅琴姐',
      gender: 'female',
      avatar: { id: 'drv-yaqin', label: '雅', bgClass: 'bg-rose-100', textClass: 'text-rose-700' },
      identityTag: '认证合作女司机',
      carModel: '珍珠白 日产轩逸·电驱版',
      plateNumber: '闽E·***66',
      completedOrders: 342,
      positiveRate: '99.9%',
      drivingYears: 8,
      verifications: STANDARD_VERIFICATIONS,
      reviews: [
        {
          id: 'r401',
          author: '苏*婷',
          college: '法学院',
          date: '今天',
          rating: 5,
          content: '琴姐人超温柔，对船班时间了如指掌，赶船找她最安心！',
        },
        {
          id: 'r402',
          author: '王*洁',
          college: '英语系',
          date: '4天前',
          rating: 5,
          content: '车里干净没有异味，驾驶平稳不急刹，五星推荐。',
        },
      ],
    },
    joinedUserIds: [],
    createdAt: 1700000500,
  },
  {
    id: 'trip-205',
    from: '厦门中山路',
    to: '嘉庚中门',
    dateLabel: '今天',
    rawDate: '2026-12-15',
    time: '21:30',
    totalSeats: 4,
    currentSeats: 3,
    pricePerPerson: 30,
    hostName: '苏苏学姐',
    hostCollege: '人文院',
    wechatId: 'susu_news09',
    tags: ['仅限女生', 'AA制'],
    categories: ['厦门岛内', '返校'],
    note: '夜间女生结伴返校专车，中华城集合走厦漳大桥直达校门，不用赶末班船',
    passengers: [
      { id: 'p8', label: '苏', bgClass: 'bg-rose-100', textClass: 'text-rose-700' },
      { id: 'p9', label: '禾', bgClass: 'bg-pink-100', textClass: 'text-pink-700' },
      DEMO_FEMALE_USER.avatar,
    ],
    driver: {
      id: 'drv-susu',
      name: '苏苏学姐',
      gender: 'female',
      avatar: { id: 'drv-susu', label: '苏', bgClass: 'bg-rose-100', textClass: 'text-rose-700' },
      identityTag: '嘉庚认证女车主',
      carModel: '樱花粉 欧拉好猫',
      plateNumber: '闽D·***72',
      completedOrders: 74,
      positiveRate: '100%',
      drivingYears: 4,
      verifications: STANDARD_VERIFICATIONS,
      reviews: [
        {
          id: 'r501',
          author: '林*予',
          college: '设艺院',
          date: '昨天',
          rating: 5,
          content: '晚上从厦门回漳州港最怕一个人打车，坐学姐的车安全感拉满！',
        },
        {
          id: 'r502',
          author: '赵*雯',
          college: '会计系',
          date: '上周',
          rating: 5,
          content: '直接送到宿舍区门口看着我们进去才开走，太暖心了。',
        },
      ],
    },
    joinedUserIds: [DEMO_FEMALE_USER.id],
    createdAt: 1700000400,
  },
  {
    id: 'trip-206',
    from: '敬贤园区',
    to: '厦门北站',
    dateLabel: '明天',
    rawDate: '2026-12-16',
    time: '13:20',
    totalSeats: 4,
    currentSeats: 2,
    pricePerPerson: 48,
    hostName: '周同学',
    hostCollege: '会计系',
    wechatId: 'zhou_cpa99',
    tags: ['大件行李', '可微调时间'],
    categories: ['厦门北站/机场'],
    note: '赶 14:40 高铁，敬贤 6 号楼路口上车，走海沧隧道不堵车',
    passengers: [
      { id: 'p11', label: '周', bgClass: 'bg-blue-100', textClass: 'text-blue-700' },
      { id: 'p12', label: '安', bgClass: 'bg-cyan-100', textClass: 'text-cyan-700' },
    ],
    driver: {
      id: 'drv-zhou',
      name: '周同学',
      gender: 'male',
      avatar: { id: 'drv-zhou', label: '周', bgClass: 'bg-blue-100', textClass: 'text-blue-700' },
      identityTag: '嘉庚认证车主',
      carModel: '星际白 比亚迪秦 PLUS',
      plateNumber: '闽D·***95',
      completedOrders: 103,
      positiveRate: '99.3%',
      drivingYears: 4,
      verifications: STANDARD_VERIFICATIONS,
      reviews: [
        {
          id: 'r601',
          author: '许*博',
          college: '财政系',
          date: '3天前',
          rating: 5,
          content: '路线规划很熟，避开了拥堵路段，提前半小时到北站进站口。',
        },
        {
          id: 'r602',
          author: '郭*铭',
          college: '信息院',
          date: '2周前',
          rating: 5,
          content: '高速费平摊明明白白，同学之间沟通很顺畅。',
        },
      ],
    },
    joinedUserIds: [],
    createdAt: 1700000300,
  },
  {
    id: 'trip-207',
    from: '漳州港码头',
    to: '嘉庚凌云园区',
    dateLabel: '今天',
    rawDate: '2026-12-15',
    time: '18:15',
    totalSeats: 4,
    currentSeats: 3,
    pricePerPerson: 5,
    hostName: '浩然',
    hostCollege: '土木院',
    wechatId: 'haoran_civil',
    tags: ['急拼', 'AA制'],
    categories: ['漳州港码头', '返校'],
    note: '刚上 18:00 厦门开往漳州港的船，下船出闸机直接上车回凌云',
    passengers: [
      { id: 'p16', label: '浩', bgClass: 'bg-slate-200', textClass: 'text-slate-700' },
      { id: 'p17', label: '泽', bgClass: 'bg-sky-100', textClass: 'text-sky-700' },
      DEMO_MALE_USER.avatar,
    ],
    driver: {
      id: 'drv-haoran',
      name: '浩然',
      gender: 'male',
      avatar: { id: 'drv-haoran', label: '浩', bgClass: 'bg-slate-200', textClass: 'text-slate-700' },
      identityTag: '校友车主',
      carModel: '冰川白 大众 ID.4 CROZZ',
      plateNumber: '闽E·***19',
      completedOrders: 64,
      positiveRate: '99.1%',
      drivingYears: 3,
      verifications: STANDARD_VERIFICATIONS,
      reviews: [
        {
          id: 'r701',
          author: '何*杰',
          college: '土木院',
          date: '昨天',
          rating: 5,
          content: '下船不用排队等出租车，直接上校友车回园区太方便了。',
        },
        {
          id: 'r702',
          author: '宋*阳',
          college: '机电院',
          date: '6天前',
          rating: 5,
          content: '准时靠谱，电车坐着很安静不晕车。',
        },
      ],
    },
    joinedUserIds: [DEMO_MALE_USER.id],
    createdAt: 1700000200,
  },
  {
    id: 'trip-208',
    from: '漳州站',
    to: '嘉庚北门',
    dateLabel: '周日',
    rawDate: '2026-12-20',
    time: '19:40',
    totalSeats: 4,
    currentSeats: 2,
    pricePerPerson: 18,
    hostName: '知夏学姐',
    hostCollege: '音乐系',
    wechatId: 'summer_music7',
    tags: ['仅限女生', '可微调时间'],
    categories: ['漳州站', '返校'],
    note: '周日晚动车返校，地下网约车候车区 B 区上车，直达北门/各园区',
    passengers: [
      { id: 'p18', label: '夏', bgClass: 'bg-rose-100', textClass: 'text-rose-700' },
      { id: 'p19', label: '琳', bgClass: 'bg-emerald-100', textClass: 'text-emerald-700' },
    ],
    driver: {
      id: 'drv-zhixia',
      name: '知夏学姐',
      gender: 'female',
      avatar: { id: 'drv-zhixia', label: '夏', bgClass: 'bg-rose-100', textClass: 'text-rose-700' },
      identityTag: '嘉庚认证女车主',
      carModel: '薄荷绿 小鹏 MONA M03',
      plateNumber: '闽D·***26',
      completedOrders: 68,
      positiveRate: '99.7%',
      drivingYears: 3,
      verifications: STANDARD_VERIFICATIONS,
      reviews: [
        {
          id: 'r801',
          author: '叶*彤',
          college: '音乐系',
          date: '4天前',
          rating: 5,
          content: '车子颜值超高，学姐歌单好听开车又稳，周日返校首选！',
        },
        {
          id: 'r802',
          author: '谢*瑶',
          college: '国商院',
          date: '上周',
          rating: 5,
          content: '动车晚点了10分钟学姐也耐心等我们，非常感谢！',
        },
      ],
    },
    joinedUserIds: [],
    createdAt: 1700000100,
  },
];

export function buildDriverProfileForUser(user: CurrentUser): DriverProfile {
  return {
    id: `drv-${user.id}`,
    name: user.name,
    gender: user.gender,
    avatar: user.avatar,
    identityTag: user.gender === 'female' ? '嘉庚认证女车主' : '嘉庚认证车主',
    carModel: user.gender === 'female' ? '纯白色 比亚迪海豚' : '星际白 小鹏 P7i',
    plateNumber: '闽E·***23',
    completedOrders: Math.max(12, user.completedTripsCount),
    positiveRate: '100%',
    drivingYears: 3,
    verifications: STANDARD_VERIFICATIONS,
    reviews: [
      {
        id: `rev-${user.id}-1`,
        author: '林*欣',
        college: '会计系',
        date: '近期',
        rating: 5,
        content: '准时守约，沟通礼貌顺畅，车内干净整洁，非常靠谱的嘉庚校友！',
      },
      {
        id: `rev-${user.id}-2`,
        author: '张*铭',
        college: '信息院',
        date: '上周',
        rating: 5,
        content: '路线熟悉开车平稳，AA分摊公开透明，下次还一起拼。',
      },
    ],
  };
}

export function inferCategories(from: string, to: string): FilterCategory[] {
  const categories = new Set<FilterCategory>();
  const combined = `${from} ${to}`;

  if (combined.includes('码头') || combined.includes('漳州港')) {
    categories.add('漳州港码头');
  }
  if (
    combined.includes('中山路') ||
    combined.includes('厦门岛') ||
    combined.includes('曾厝垵') ||
    combined.includes('万象城') ||
    combined.includes('思明') ||
    combined.includes('湖里') ||
    combined.includes('SM') ||
    combined.includes('环岛路') ||
    combined.includes('厦大本部')
  ) {
    categories.add('厦门岛内');
  }
  if (combined.includes('漳州站')) {
    categories.add('漳州站');
  }
  if (
    combined.includes('北站') ||
    combined.includes('机场') ||
    combined.includes('高崎') ||
    combined.includes('T3') ||
    combined.includes('T4')
  ) {
    categories.add('厦门北站/机场');
  }

  const toIsCampus =
    to.includes('嘉庚') ||
    to.includes('北门') ||
    to.includes('中门') ||
    to.includes('南门') ||
    to.includes('敬贤') ||
    to.includes('凌云') ||
    to.includes('丰庭') ||
    to.includes('芙蓉');
  const fromIsCampus =
    from.includes('嘉庚') ||
    from.includes('北门') ||
    from.includes('中门') ||
    from.includes('南门') ||
    from.includes('敬贤') ||
    from.includes('凌云');

  if (toIsCampus && !fromIsCampus) {
    categories.add('返校');
  }

  return Array.from(categories);
}
