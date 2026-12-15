import React, { useEffect, useMemo, useState } from 'react';
import {
  ShieldCheck,
  Plus,
  Compass,
  User,
  Copy,
  Check,
  Sparkles,
  AlertCircle,
  Ship,
  UserCheck,
} from 'lucide-react';
import {
  CarpoolTrip,
  CurrentUser,
  DriverProfile,
  FilterCategory,
} from './types';
import { FILTER_CATEGORIES, INITIAL_TRIPS } from './mockData';
import { PhoneFrame } from './components/PhoneFrame';
import { BottomSheet } from './components/BottomSheet';
import { TripCard } from './components/TripCard';
import { PublishTab } from './components/PublishTab';
import { MyTripsTab } from './components/MyTripsTab';
import { AuthSheet } from './components/AuthSheet';
import { DriverProfileSheet } from './components/DriverProfileSheet';

const TRIPS_STORAGE_KEY = 'xujc_carpool_trips_v2';
const USER_STORAGE_KEY = 'xujc_carpool_user_v2';
const REG_USERS_STORAGE_KEY = 'xujc_carpool_reg_users_v2';

type ActiveTab = 'hall' | 'publish' | 'mine';

type PendingIntent =
  | { type: 'none' }
  | { type: 'tab'; tab: 'publish' | 'mine' }
  | { type: 'join_trip'; tripId: string };

type SheetState =
  | { type: 'none' }
  | { type: 'confirm_join'; trip: CarpoolTrip }
  | { type: 'show_wechat'; trip: CarpoolTrip; justJoined?: boolean }
  | { type: 'confirm_cancel'; trip: CarpoolTrip; mode: 'cancel' | 'revoke' };

export const App: React.FC = () => {
  const [trips, setTrips] = useState<CarpoolTrip[]>(() => {
    try {
      const raw = localStorage.getItem(TRIPS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0 && parsed[0].driver) {
          return parsed;
        }
      }
    } catch {
      // Fallback to initial mock data
    }
    return INITIAL_TRIPS;
  });

  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(() => {
    try {
      const raw = localStorage.getItem(USER_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const [registeredUsers, setRegisteredUsers] = useState<CurrentUser[]>(() => {
    try {
      const raw = localStorage.getItem(REG_USERS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [femalePriorityEnabled, setFemalePriorityEnabled] = useState(true);
  const [authSheetOpen, setAuthSheetOpen] = useState(false);
  const [pendingIntent, setPendingIntent] = useState<PendingIntent>({ type: 'none' });
  const [inspectingDriver, setInspectingDriver] = useState<DriverProfile | null>(null);

  const [activeTab, setActiveTab] = useState<ActiveTab>('hall');
  const [selectedFilter, setSelectedFilter] = useState<FilterCategory>('全部');
  const [sheetState, setSheetState] = useState<SheetState>({ type: 'none' });
  const [copiedWechat, setCopiedWechat] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(TRIPS_STORAGE_KEY, JSON.stringify(trips));
    } catch {
      // Ignore storage errors
    }
  }, [trips]);

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(currentUser));
      } else {
        localStorage.removeItem(USER_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [currentUser]);

  useEffect(() => {
    try {
      localStorage.setItem(REG_USERS_STORAGE_KEY, JSON.stringify(registeredUsers));
    } catch {
      // Ignore storage errors
    }
  }, [registeredUsers]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 2600);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const isFemalePriorityTrip = (trip: CarpoolTrip): boolean => {
    return trip.driver.gender === 'female' || trip.tags.includes('仅限女生');
  };

  const isFemaleGuardActive =
    currentUser?.gender === 'female' && femalePriorityEnabled;

  // Filter & Sort trips (Female safety guardian priority vs default chronological order)
  const displayedTrips = useMemo(() => {
    const base =
      selectedFilter === '全部'
        ? [...trips]
        : trips.filter((trip) => trip.categories.includes(selectedFilter));

    return base.sort((a, b) => {
      // Keep newly published trips by current user pinned at the very top
      const aMine = Boolean(currentUser && a.publishedByUserId === currentUser.id);
      const bMine = Boolean(currentUser && b.publishedByUserId === currentUser.id);
      if (aMine !== bMine) return aMine ? -1 : 1;

      // Female priority sorting when logged in as female and toggle is ON
      if (isFemaleGuardActive) {
        const aFemale = isFemalePriorityTrip(a);
        const bFemale = isFemalePriorityTrip(b);
        if (aFemale !== bFemale) return aFemale ? -1 : 1;
      }

      // Default chronological order by departure date + time
      const timeKeyA = `${a.rawDate} ${a.time}`;
      const timeKeyB = `${b.rawDate} ${b.time}`;
      return timeKeyA.localeCompare(timeKeyB);
    });
  }, [trips, selectedFilter, currentUser, isFemaleGuardActive]);

  const myActiveCount = useMemo(() => {
    if (!currentUser) return 0;
    return trips.filter(
      (t) =>
        t.joinedUserIds.includes(currentUser.id) ||
        t.publishedByUserId === currentUser.id
    ).length;
  }, [trips, currentUser]);

  // Require login interceptor
  const handleTabNavigation = (tab: ActiveTab) => {
    if (tab === 'hall') {
      setActiveTab('hall');
      return;
    }
    if (!currentUser) {
      setPendingIntent({ type: 'tab', tab });
      setAuthSheetOpen(true);
      return;
    }
    setActiveTab(tab);
  };

  const handleJoinButtonClick = (trip: CarpoolTrip) => {
    if (!currentUser) {
      setPendingIntent({ type: 'join_trip', tripId: trip.id });
      setAuthSheetOpen(true);
      return;
    }
    if (currentUser.gender === 'male' && trip.tags.includes('仅限女生')) {
      showToast('该行程仅限女生加入');
      return;
    }
    setCopiedWechat(false);
    setSheetState({ type: 'confirm_join', trip });
  };

  // Handle login or registration completion
  const handleAuthSuccess = (user: CurrentUser, isNewRegistration = false) => {
    if (isNewRegistration) {
      setRegisteredUsers((prev) => [
        ...prev.filter((u) => u.studentId.toUpperCase() !== user.studentId.toUpperCase()),
        user,
      ]);
    }
    setCurrentUser(user);
    if (user.gender === 'female') {
      setFemalePriorityEnabled(true);
    }
    setAuthSheetOpen(false);

    if (user.gender === 'female') {
      showToast(`欢迎 ${user.name}，已开启女司机优先匹配守护`);
    } else {
      showToast(
        isNewRegistration
          ? `注册认证成功，欢迎 ${user.name}`
          : `已切换至 ${user.name}（男学生账号）`
      );
    }

    // Fulfill intercepted user action
    if (pendingIntent.type === 'tab') {
      setActiveTab(pendingIntent.tab);
    } else if (pendingIntent.type === 'join_trip') {
      const targetTrip = trips.find((t) => t.id === pendingIntent.tripId);
      if (targetTrip) {
        if (user.gender === 'male' && targetTrip.tags.includes('仅限女生')) {
          showToast('当前为男学生账号，仅限女生行程已自动拦截');
        } else if (
          !targetTrip.joinedUserIds.includes(user.id) &&
          targetTrip.currentSeats < targetTrip.totalSeats
        ) {
          setCopiedWechat(false);
          setSheetState({ type: 'confirm_join', trip: targetTrip });
        }
      }
    }
    setPendingIntent({ type: 'none' });
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveTab('hall');
    showToast('已退出登录');
  };

  // Confirm joining a carpool trip
  const handleConfirmJoin = (trip: CarpoolTrip) => {
    if (!currentUser) return;
    let updatedTripRef: CarpoolTrip = trip;

    setTrips((prev) =>
      prev.map((item) => {
        if (item.id !== trip.id) return item;
        if (
          item.joinedUserIds.includes(currentUser.id) ||
          item.currentSeats >= item.totalSeats
        ) {
          return item;
        }

        const updated: CarpoolTrip = {
          ...item,
          currentSeats: item.currentSeats + 1,
          joinedUserIds: [...item.joinedUserIds, currentUser.id],
          passengers: [...item.passengers, currentUser.avatar],
        };
        updatedTripRef = updated;
        return updated;
      })
    );

    setCopiedWechat(false);
    setSheetState({
      type: 'show_wechat',
      trip: updatedTripRef,
      justJoined: true,
    });
    showToast('已加入拼车，同步至「我的行程」');
  };

  const handleCopyWechat = async (wechatId: string) => {
    try {
      await navigator.clipboard.writeText(wechatId);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = wechatId;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedWechat(true);
    showToast('微信号已复制到剪贴板');
  };

  const handlePublishTrip = (newTrip: CarpoolTrip) => {
    setTrips((prev) => [newTrip, ...prev]);
    setSelectedFilter('全部');
    setActiveTab('hall');
    showToast('发布成功，已置顶展示在拼车大厅');
  };

  const handleExecuteCancelOrRevoke = (
    trip: CarpoolTrip,
    mode: 'cancel' | 'revoke'
  ) => {
    if (!currentUser) return;
    if (mode === 'revoke') {
      setTrips((prev) => prev.filter((item) => item.id !== trip.id));
      showToast('已撤销该拼车发布');
    } else {
      setTrips((prev) =>
        prev.map((item) => {
          if (item.id !== trip.id) return item;
          return {
            ...item,
            currentSeats: Math.max(1, item.currentSeats - 1),
            joinedUserIds: item.joinedUserIds.filter((id) => id !== currentUser.id),
            passengers: item.passengers.filter((p) => p.id !== currentUser.id),
          };
        })
      );
      showToast('已取消拼车，座位余量已同步恢复');
    }
    setSheetState({ type: 'none' });
  };

  // Reset demo data for live presentation
  const handleResetDemo = () => {
    localStorage.removeItem(TRIPS_STORAGE_KEY);
    localStorage.removeItem(USER_STORAGE_KEY);
    localStorage.removeItem(REG_USERS_STORAGE_KEY);
    setTrips(INITIAL_TRIPS);
    setCurrentUser(null);
    setRegisteredUsers([]);
    setFemalePriorityEnabled(true);
    setSelectedFilter('全部');
    setActiveTab('hall');
    setSheetState({ type: 'none' });
    setInspectingDriver(null);
    setAuthSheetOpen(false);
    showToast('已重置为初始未登录演示状态');
  };

  return (
    <PhoneFrame onResetDemo={handleResetDemo}>
      {/* Floating Toast Notification inside iPhone screen */}
      {toastMessage && (
        <div className="absolute top-3 left-1/2 z-50 w-max max-w-[88%] px-4 py-2 rounded-full bg-[#18181B]/92 backdrop-blur-md text-white text-xs font-medium shadow-[0_8px_24px_rgba(0,0,0,0.18)] flex items-center gap-1.5 animate-toast-in pointer-events-none">
          <Sparkles className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
          <span className="truncate">{toastMessage}</span>
        </div>
      )}

      {/* TAB 1: 拼车大厅 */}
      {activeTab === 'hall' && (
        <div className="flex-1 overflow-y-auto no-scrollbar pb-28">
          {/* Frosted Sticky Header + Campus Auth Bar + Filter Pills */}
          <div className="sticky top-0 z-20 bg-white/80 backdrop-blur-xl border-b border-black/[0.03] pt-[max(0.875rem,env(safe-area-inset-top))] sm:pt-2 pb-3">
            <div className="px-5 flex items-center justify-between mb-2.5 gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h1 className="text-[21px] font-bold text-[#18181B] tracking-tight">
                    嘉庚拼车
                  </h1>
                  <span className="px-1.5 py-0.5 rounded-md bg-sky-50 text-sky-600 text-[10px] font-semibold tracking-wide">
                    XUJC
                  </span>
                </div>
                <p className="text-[11px] text-zinc-400 mt-0.5 truncate">
                  厦大嘉庚学院校友实名互助顺路出行
                </p>
              </div>

              {/* Campus Student ID Auth / Login Status Pill */}
              {currentUser ? (
                <button
                  type="button"
                  onClick={() => {
                    setPendingIntent({ type: 'none' });
                    setAuthSheetOpen(true);
                  }}
                  title="点击可快捷切换演示账号"
                  className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border active:scale-[0.96] transition-all cursor-pointer ${
                    currentUser.gender === 'female'
                      ? 'bg-rose-50/90 border-rose-100 text-rose-700'
                      : 'bg-emerald-50/90 border-emerald-100 text-emerald-700'
                  }`}
                >
                  <ShieldCheck
                    className={`w-3.5 h-3.5 shrink-0 ${
                      currentUser.gender === 'female'
                        ? 'text-rose-500'
                        : 'text-[#10B981]'
                    }`}
                  />
                  <span className="text-[11px] font-semibold">
                    {currentUser.name} · {currentUser.gender === 'female' ? '女' : '男'} | 已认证
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setPendingIntent({ type: 'none' });
                    setAuthSheetOpen(true);
                  }}
                  className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#18181B] text-white text-[11px] font-semibold shadow-2xs active:scale-[0.96] transition-all cursor-pointer"
                >
                  <UserCheck className="w-3.5 h-3.5 text-[#10B981]" />
                  <span>登录 / 学号认证</span>
                </button>
              )}
            </div>

            {/* Horizontal Smooth Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar px-5 pt-0.5">
              {FILTER_CATEGORIES.map((category) => {
                const active = selectedFilter === category;
                return (
                  <button
                    key={category}
                    onClick={() => setSelectedFilter(category)}
                    className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium active:scale-[0.96] transition-all duration-150 cursor-pointer ${
                      active
                        ? 'bg-[#18181B] text-white shadow-[0_2px_8px_rgba(24,24,27,0.16)]'
                        : 'bg-[#F7F8FA] text-zinc-600 hover:bg-zinc-200/60 border border-black/[0.03]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Female Student Safety Guardian Priority Bar (Shown automatically when logged in as female) */}
          {currentUser?.gender === 'female' && (
            <div className="px-4 pt-3">
              <div
                className={`px-3.5 py-2.5 rounded-2xl border flex items-center justify-between gap-2.5 transition-all duration-200 ${
                  femalePriorityEnabled
                    ? 'bg-rose-50/90 border-rose-100 text-rose-600'
                    : 'bg-white border-black/[0.04] text-zinc-500'
                }`}
              >
                <div className="text-[11.5px] font-semibold leading-snug">
                  {femalePriorityEnabled
                    ? '🛡️ 女性安全守护已开启：已为您优先匹配并置顶女司机行程'
                    : '🛡️ 女性安全守护已暂停：当前按默认出发时间排序'}
                </div>

                {/* iOS Native Toggle Switch */}
                <button
                  type="button"
                  role="switch"
                  aria-checked={femalePriorityEnabled}
                  aria-label="女性安全守护开关"
                  onClick={() => {
                    const next = !femalePriorityEnabled;
                    setFemalePriorityEnabled(next);
                    showToast(
                      next
                        ? '已开启女司机优先匹配置顶'
                        : '已切换为默认出发时间排序'
                    );
                  }}
                  className={`relative w-11 h-6 rounded-full shrink-0 transition-colors duration-200 cursor-pointer ${
                    femalePriorityEnabled ? 'bg-rose-500' : 'bg-zinc-300'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
                      femalePriorityEnabled ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>
          )}

          {/* Subtle Ferry Tip Banner */}
          <div className="px-4 pt-2.5">
            <div className="px-3.5 py-2.5 rounded-2xl bg-white border border-black/[0.04] shadow-[0_4px_20px_rgba(0,0,0,0.02)] flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 text-zinc-600 min-w-0">
                <span className="w-6 h-6 rounded-full bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                  <Ship className="w-3.5 h-3.5" />
                </span>
                <span className="truncate">
                  漳州港快艇每 15 分钟一班，点击卡片司机栏可核验车辆资质
                </span>
              </div>
              <span className="text-[11px] font-semibold text-[#0EA5E9] shrink-0 ml-2 tabular-nums">
                {displayedTrips.length} 条行程
              </span>
            </div>
          </div>

          {/* Carpool Cards List */}
          <div className="px-4 pt-3 space-y-3">
            {displayedTrips.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 border border-black/[0.04] text-center">
                <p className="text-sm font-medium text-zinc-600">
                  暂无「{selectedFilter}」方向的拼车
                </p>
                <p className="text-xs text-zinc-400 mt-1 mb-4">
                  你可以主动发起一条，顺路校友很快就会响应
                </p>
                <button
                  onClick={() => handleTabNavigation('publish')}
                  className="px-4 py-2 rounded-xl bg-[#18181B] text-white text-xs font-medium active:scale-[0.98] transition-all cursor-pointer"
                >
                  去发布行程
                </button>
              </div>
            ) : (
              displayedTrips.map((trip) => (
                <TripCard
                  key={trip.id}
                  trip={trip}
                  currentUser={currentUser}
                  showFemalePriorityBadge={
                    Boolean(isFemaleGuardActive) && isFemalePriorityTrip(trip)
                  }
                  onJoinClick={handleJoinButtonClick}
                  onViewWechatClick={(t) => {
                    setCopiedWechat(false);
                    setSheetState({ type: 'show_wechat', trip: t });
                  }}
                  onViewDriverClick={(drv) => setInspectingDriver(drv)}
                />
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 2: 发布行程 */}
      {activeTab === 'publish' && currentUser && (
        <PublishTab currentUser={currentUser} onPublish={handlePublishTrip} />
      )}

      {/* TAB 3: 我的行程 */}
      {activeTab === 'mine' && currentUser && (
        <MyTripsTab
          currentUser={currentUser}
          trips={trips}
          onShowWechat={(t) => {
            setCopiedWechat(false);
            setSheetState({ type: 'show_wechat', trip: t });
          }}
          onViewDriver={(drv) => setInspectingDriver(drv)}
          onCancelOrRevokeRequest={(t, mode) =>
            setSheetState({ type: 'confirm_cancel', trip: t, mode })
          }
          onGoToHall={() => setActiveTab('hall')}
          onSwitchAccount={() => {
            setPendingIntent({ type: 'none' });
            setAuthSheetOpen(true);
          }}
          onLogout={handleLogout}
        />
      )}

      {/* Floating Capsule Frosted Dock (3 Fixed Tabs) */}
      <div className="absolute bottom-[max(1rem,env(safe-area-inset-bottom))] sm:bottom-5 left-5 right-5 z-30">
        <nav className="h-[60px] px-6 rounded-full bg-white/85 backdrop-blur-xl border border-black/[0.05] shadow-[0_8px_30px_rgba(0,0,0,0.08)] flex items-center justify-between">
          <button
            onClick={() => handleTabNavigation('hall')}
            className={`flex flex-col items-center justify-center gap-0.5 px-3 py-1 rounded-full active:scale-[0.95] transition-all duration-150 cursor-pointer ${
              activeTab === 'hall' ? 'text-[#18181B]' : 'text-zinc-400 hover:text-zinc-600'
            }`}
          >
            <div className="relative">
              <Compass
                className={`w-5 h-5 ${
                  activeTab === 'hall' ? 'stroke-[2.3]' : 'stroke-[1.8]'
                }`}
              />
              {activeTab === 'hall' && (
                <span className="absolute -top-0.5 -right-1 w-1.5 h-1.5 rounded-full bg-[#10B981]" />
              )}
            </div>
            <span className="text-[11px] font-semibold">拼车大厅</span>
          </button>

          <button
            onClick={() => handleTabNavigation('publish')}
            aria-label="发布行程"
            className="-mt-5 flex flex-col items-center justify-center active:scale-[0.94] transition-all duration-150 cursor-pointer group"
          >
            <div
              className={`w-[50px] h-[50px] rounded-full bg-[#18181B] text-white flex items-center justify-center shadow-[0_8px_20px_rgba(24,24,27,0.28)] ring-4 ring-white/95 transition-transform ${
                activeTab === 'publish' ? 'ring-emerald-100 bg-zinc-900' : ''
              }`}
            >
              <Plus
                className={`w-6 h-6 stroke-[2.4] transition-transform duration-200 ${
                  activeTab === 'publish' ? 'rotate-45 text-[#10B981]' : ''
                }`}
              />
            </div>
            <span
              className={`text-[10px] font-semibold mt-0.5 ${
                activeTab === 'publish' ? 'text-[#18181B]' : 'text-zinc-500'
              }`}
            >
              发布
            </span>
          </button>

          <button
            onClick={() => handleTabNavigation('mine')}
            className={`flex flex-col items-center justify-center gap-0.5 px-3 py-1 rounded-full active:scale-[0.95] transition-all duration-150 cursor-pointer ${
              activeTab === 'mine' ? 'text-[#18181B]' : 'text-zinc-400 hover:text-zinc-600'
            }`}
          >
            <div className="relative">
              <User
                className={`w-5 h-5 ${
                  activeTab === 'mine' ? 'stroke-[2.3]' : 'stroke-[1.8]'
                }`}
              />
              {myActiveCount > 0 && (
                <span className="absolute -top-1 -right-2 min-w-[15px] h-[15px] px-1 rounded-full bg-emerald-500 text-white text-[9px] font-bold flex items-center justify-center tabular-nums">
                  {myActiveCount}
                </span>
              )}
            </div>
            <span className="text-[11px] font-semibold">我的行程</span>
          </button>
        </nav>
      </div>

      {/* AUTH SHEET: Login / Register / Quick Defense Demo Switch */}
      <AuthSheet
        open={authSheetOpen}
        onClose={() => {
          setAuthSheetOpen(false);
          setPendingIntent({ type: 'none' });
        }}
        registeredUsers={registeredUsers}
        onAuthSuccess={handleAuthSuccess}
      />

      {/* DRIVER PROFILE SHEET: Vehicle, Metrics, 5 Verifications & Reviews */}
      <DriverProfileSheet
        driver={inspectingDriver}
        onClose={() => setInspectingDriver(null)}
      />

      {/* BOTTOM SHEET 1: Confirm Join Carpool */}
      <BottomSheet
        open={sheetState.type === 'confirm_join'}
        onClose={() => setSheetState({ type: 'none' })}
        title="确认加入拼车"
        subtitle="加入后将为你预留座位，并展示发起人微信号"
      >
        {sheetState.type === 'confirm_join' && (
          <div className="space-y-4">
            <div className="p-3.5 rounded-2xl bg-[#F7F8FA] space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-bold text-[#18181B] tabular-nums">
                    {sheetState.trip.time}
                  </span>
                  <span className="text-xs text-zinc-500">
                    {sheetState.trip.dateLabel}
                  </span>
                </div>
                <span className="text-sm font-bold text-[#18181B] tabular-nums">
                  约 ¥{sheetState.trip.pricePerPerson} /人
                </span>
              </div>

              <div className="text-sm font-semibold text-[#18181B]">
                {sheetState.trip.from} → {sheetState.trip.to}
              </div>

              <div className="flex items-center justify-between text-xs text-zinc-500 pt-2 border-t border-black/[0.04]">
                <span>
                  司机：{sheetState.trip.driver.name}（{sheetState.trip.driver.plateNumber}）
                </span>
                <span className="text-emerald-600 font-medium tabular-nums">
                  加入后 {sheetState.trip.currentSeats + 1}/{sheetState.trip.totalSeats} 人
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2 text-[11px] text-zinc-400 leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
              <span>
                双方均已完成嘉庚学院学号实名核验，司机五项安全证件均在有效期内。
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5 pt-1">
              <button
                onClick={() => setSheetState({ type: 'none' })}
                className="col-span-1 py-3 rounded-2xl bg-zinc-100 text-zinc-600 text-sm font-semibold active:scale-[0.98] transition-all cursor-pointer"
              >
                再看看
              </button>
              <button
                onClick={() => handleConfirmJoin(sheetState.trip)}
                className="col-span-2 py-3 rounded-2xl bg-[#18181B] text-white text-sm font-semibold shadow-[0_6px_20px_rgba(24,24,27,0.2)] active:scale-[0.98] transition-all cursor-pointer"
              >
                确认加入并看微信
              </button>
            </div>
          </div>
        )}
      </BottomSheet>

      {/* BOTTOM SHEET 2: View & Copy WeChat ID */}
      <BottomSheet
        open={sheetState.type === 'show_wechat'}
        onClose={() => setSheetState({ type: 'none' })}
        title={
          sheetState.type === 'show_wechat' && sheetState.justJoined
            ? '加入成功 · 联系发起人'
            : '拼车联系微信号'
        }
        subtitle="添加微信时请备注「嘉庚拼车」方便快速通过"
      >
        {sheetState.type === 'show_wechat' && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-[#F7F8FA] border border-black/[0.03] flex items-center justify-between">
              <div>
                <div className="text-xs text-zinc-400 mb-0.5">
                  {sheetState.trip.hostName}（{sheetState.trip.hostCollege}）的微信号
                </div>
                <div className="text-[18px] font-bold text-[#18181B] tracking-tight select-all tabular-nums">
                  {sheetState.trip.wechatId}
                </div>
              </div>

              <button
                onClick={() => handleCopyWechat(sheetState.trip.wechatId)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold active:scale-[0.96] transition-all cursor-pointer ${
                  copiedWechat
                    ? 'bg-emerald-500 text-white'
                    : 'bg-[#18181B] text-white'
                }`}
              >
                {copiedWechat ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    已复制
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    一键复制
                  </>
                )}
              </button>
            </div>

            <div className="px-3.5 py-2.5 rounded-xl bg-emerald-50/70 text-emerald-700 text-xs flex items-center justify-between">
              <span>
                行程：{sheetState.trip.dateLabel} {sheetState.trip.time} ·{' '}
                {sheetState.trip.from} → {sheetState.trip.to}
              </span>
            </div>

            <button
              onClick={() => setSheetState({ type: 'none' })}
              className="w-full py-3 rounded-2xl bg-zinc-100 hover:bg-zinc-200/70 text-[#18181B] text-sm font-semibold active:scale-[0.98] transition-all cursor-pointer"
            >
              我知道了
            </button>
          </div>
        )}
      </BottomSheet>

      {/* BOTTOM SHEET 3: Confirm Cancel / Revoke */}
      <BottomSheet
        open={sheetState.type === 'confirm_cancel'}
        onClose={() => setSheetState({ type: 'none' })}
        title={
          sheetState.type === 'confirm_cancel' && sheetState.mode === 'revoke'
            ? '确认撤销发布？'
            : '确认取消拼车？'
        }
        subtitle={
          sheetState.type === 'confirm_cancel' && sheetState.mode === 'revoke'
            ? '撤销后该行程将从拼车大厅移除'
            : '取消后座位将重新释放给其他顺路同学'
        }
      >
        {sheetState.type === 'confirm_cancel' && (
          <div className="space-y-4">
            <div className="p-3.5 rounded-2xl bg-[#F7F8FA] flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />
              <div className="text-xs text-zinc-600 leading-relaxed">
                <div className="font-semibold text-[#18181B] text-sm mb-0.5">
                  {sheetState.trip.dateLabel} {sheetState.trip.time} ·{' '}
                  {sheetState.trip.from} → {sheetState.trip.to}
                </div>
                若已添加对方微信，请记得在微信上礼貌告知一声哦。
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={() => setSheetState({ type: 'none' })}
                className="py-3 rounded-2xl bg-zinc-100 text-zinc-700 text-sm font-semibold active:scale-[0.98] transition-all cursor-pointer"
              >
                保留行程
              </button>
              <button
                onClick={() =>
                  handleExecuteCancelOrRevoke(sheetState.trip, sheetState.mode)
                }
                className="py-3 rounded-2xl bg-rose-600 text-white text-sm font-semibold active:scale-[0.98] transition-all cursor-pointer"
              >
                {sheetState.mode === 'revoke' ? '确认撤销' : '确认取消'}
              </button>
            </div>
          </div>
        )}
      </BottomSheet>
    </PhoneFrame>
  );
};

export default App;
