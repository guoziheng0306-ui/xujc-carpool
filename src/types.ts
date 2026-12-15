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

export type Gender = 'female' | 'male';

export interface PassengerAvatar {
  id: string;
  label: string;
  bgClass: string;
  textClass: string;
}

export interface DriverReview {
  id: string;
  author: string;
  college: string;
  date: string;
  rating: number;
  content: string;
}

export interface DriverProfile {
  id: string;
  name: string;
  gender: Gender;
  avatar: PassengerAvatar;
  identityTag: string; // e.g. '嘉庚认证女车主' | '认证合作女司机' | '校友车主'
  carModel: string; // e.g. '奶白色 比亚迪海豚'
  plateNumber: string; // e.g. '闽E·***88'
  completedOrders: number;
  positiveRate: string; // e.g. '99.8%'
  drivingYears: number;
  verifications: string[];
  reviews: DriverReview[];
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
  driver: DriverProfile;
  joinedUserIds: string[];
  publishedByUserId?: string;
  createdAt: number;
}

export interface CurrentUser {
  id: string;
  name: string;
  studentId: string;
  gender: Gender;
  college: string;
  wechatId: string;
  password?: string;
  completedTripsCount: number;
  savedMoney: number;
  avatar: PassengerAvatar;
}
