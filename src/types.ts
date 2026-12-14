export type FilterCategory =
  | '全部'
  | '漳州港码头'
  | '厦门岛内'
  | '漳州站'
  | '厦门北站/机场'
  | '返校';

export type PreferenceTag =
  | '仅限女生'
  | '急拼'
  | '大件行李'
  | '可微调时间'
  | '不介意抽烟'
  | 'AA制';

export interface PassengerAvatar {
  id: string;
  label: string;
  bgClass: string;
  textClass: string;
}

export interface CarpoolTrip {
  id: string;
  from: string;
  to: string;
  dateLabel: string; // e.g., '今天', '明天', '周六'
  rawDate: string; // YYYY-MM-DD
  time: string; // HH:mm
  totalSeats: number;
  currentSeats: number;
  pricePerPerson: number;
  hostName: string;
  hostCollege: string;
  wechatId: string;
  tags: PreferenceTag[];
  categories: FilterCategory[];
  note?: string;
  passengers: PassengerAvatar[];
  isPublishedByMe?: boolean;
  isJoinedByMe?: boolean;
  createdAt: number;
}

export interface CurrentUser {
  id: string;
  name: string;
  studentId: string;
  college: string;
  wechatId: string;
  completedTripsCount: number;
  avatar: PassengerAvatar;
}
