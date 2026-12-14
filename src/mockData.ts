import { CarpoolTrip, CurrentUser, FilterCategory } from './types';

export const CURRENT_USER: CurrentUser = {
  id: 'me-swe23098',
  name: '陈宇轩',
  studentId: 'SWE23098',
  college: '信息院',
  wechatId: 'yuxuan_xujc23',
  completedTripsCount: 18,
  avatar: {
    id: 'me-swe23098',
    label: '宇',
    bgClass: 'bg-emerald-100',
    textClass: 'text-emerald-700',
  },
};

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
    id: 'trip-101',
    from: '嘉庚北门',
    to: '漳州港码头',
    dateLabel: '今天',
    rawDate: '2026-12-14',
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
    createdAt: 1700000700,
  },
  {
    id: 'trip-102',
    from: '凌云园区',
    to: '漳州站',
    dateLabel: '今天',
    rawDate: '2026-12-14',
    time: '16:10',
    totalSeats: 4,
    currentSeats: 2,
    pricePerPerson: 20,
    hostName: '林小鹿',
    hostCollege: '设艺院',
    wechatId: 'deer_lin2026',
    tags: ['仅限女生', '可微调时间'],
    categories: ['漳州站'],
    note: '周末动车回家，凌云三号楼下快递点集合，轻便背包无大箱子',
    passengers: [
      { id: 'p4', label: '鹿', bgClass: 'bg-rose-100', textClass: 'text-rose-700' },
      { id: 'p5', label: '晴', bgClass: 'bg-pink-100', textClass: 'text-pink-700' },
    ],
    createdAt: 1700000600,
  },
  {
    id: 'trip-103',
    from: '嘉庚南门',
    to: '厦门高崎机场 T4',
    dateLabel: '明天',
    rawDate: '2026-12-15',
    time: '09:15',
    totalSeats: 3,
    currentSeats: 2,
    pricePerPerson: 45,
    hostName: 'Kevin',
    hostCollege: '国商院',
    wechatId: 'kevin_ib24',
    tags: ['大件行李', 'AA制'],
    categories: ['厦门北站/机场', '厦门岛内'],
    note: '已约好商务顺风车走厦漳大桥直达，后备箱还能放一个 24 寸行李箱',
    passengers: [
      { id: 'p6', label: 'K', bgClass: 'bg-teal-100', textClass: 'text-teal-700' },
      { id: 'p7', label: '悦', bgClass: 'bg-violet-100', textClass: 'text-violet-700' },
    ],
    createdAt: 1700000500,
  },
  {
    id: 'trip-104',
    from: '厦门中山路',
    to: '嘉庚中门',
    dateLabel: '今天',
    rawDate: '2026-12-14',
    time: '21:30',
    totalSeats: 4,
    currentSeats: 3,
    pricePerPerson: 30,
    hostName: '苏苏',
    hostCollege: '人文院',
    wechatId: 'susu_news09',
    tags: ['可微调时间', 'AA制'],
    categories: ['厦门岛内', '返校'],
    note: '晚上在中华城逛完直接打车走厦漳大桥回校，不用赶末班船啦',
    passengers: [
      { id: 'p8', label: '苏', bgClass: 'bg-orange-100', textClass: 'text-orange-700' },
      { id: 'p9', label: '宁', bgClass: 'bg-sky-100', textClass: 'text-sky-700' },
      { id: 'p10', label: '禾', bgClass: 'bg-emerald-100', textClass: 'text-emerald-700' },
    ],
    createdAt: 1700000400,
  },
  {
    id: 'trip-105',
    from: '敬贤园区',
    to: '厦门北站',
    dateLabel: '明天',
    rawDate: '2026-12-15',
    time: '13:20',
    totalSeats: 4,
    currentSeats: 2,
    pricePerPerson: 48,
    hostName: '周同学',
    hostCollege: '会计系',
    wechatId: 'zhou_cpa99',
    tags: ['大件行李', '可微调时间'],
    categories: ['厦门北站/机场'],
    note: '赶 14:40 高铁，敬贤 6 号楼路口上车，高速费大家平摊',
    passengers: [
      { id: 'p11', label: '周', bgClass: 'bg-blue-100', textClass: 'text-blue-700' },
      { id: 'p12', label: '安', bgClass: 'bg-cyan-100', textClass: 'text-cyan-700' },
    ],
    createdAt: 1700000300,
  },
  {
    id: 'trip-106',
    from: '漳州站',
    to: '嘉庚北门',
    dateLabel: '周日',
    rawDate: '2026-12-20',
    time: '19:40',
    totalSeats: 4,
    currentSeats: 3,
    pricePerPerson: 18,
    hostName: '小栀',
    hostCollege: '法学院',
    wechatId: 'zhizhi_law23',
    tags: ['仅限女生', 'AA制'],
    categories: ['漳州站', '返校'],
    note: '周日晚动车返校，地下网约车候车区 B 区集合',
    passengers: [
      { id: 'p13', label: '栀', bgClass: 'bg-rose-100', textClass: 'text-rose-700' },
      { id: 'p14', label: '棠', bgClass: 'bg-fuchsia-100', textClass: 'text-fuchsia-700' },
      { id: 'p15', label: '冉', bgClass: 'bg-purple-100', textClass: 'text-purple-700' },
    ],
    createdAt: 1700000200,
  },
  {
    id: 'trip-107',
    from: '漳州港码头',
    to: '嘉庚凌云园区',
    dateLabel: '今天',
    rawDate: '2026-12-14',
    time: '18:15',
    totalSeats: 4,
    currentSeats: 3,
    pricePerPerson: 5,
    hostName: '浩然',
    hostCollege: '土木院',
    wechatId: 'haoran_civil',
    tags: ['急拼', 'AA制'],
    categories: ['漳州港码头', '返校'],
    note: '刚上 18:00 厦门开往漳州港的船，下船出闸机直接拼的士回凌云',
    passengers: [
      { id: 'p16', label: '浩', bgClass: 'bg-slate-200', textClass: 'text-slate-700' },
      { id: 'p17', label: '泽', bgClass: 'bg-sky-100', textClass: 'text-sky-700' },
      {
        id: CURRENT_USER.id,
        label: CURRENT_USER.avatar.label,
        bgClass: CURRENT_USER.avatar.bgClass,
        textClass: CURRENT_USER.avatar.textClass,
      },
    ],
    isJoinedByMe: true,
    createdAt: 1700000100,
  },
  {
    id: 'trip-108',
    from: '嘉庚中门',
    to: '厦门曾厝垵 / 万象城',
    dateLabel: '周六',
    rawDate: '2026-12-19',
    time: '10:30',
    totalSeats: 4,
    currentSeats: 2,
    pricePerPerson: 32,
    hostName: '知夏',
    hostCollege: '音乐系',
    wechatId: 'summer_music7',
    tags: ['可微调时间', 'AA制'],
    categories: ['厦门岛内'],
    note: '周末去岛内看展看海，沿途环岛路或万象城都可以顺路下车',
    passengers: [
      { id: 'p18', label: '夏', bgClass: 'bg-amber-100', textClass: 'text-amber-700' },
      { id: 'p19', label: '琳', bgClass: 'bg-emerald-100', textClass: 'text-emerald-700' },
    ],
    createdAt: 1700000050,
  },
];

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

  // Check if returning to campus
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
