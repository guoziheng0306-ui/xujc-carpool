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
} from 'lucide-react';
import { CarpoolTrip, FilterCategory } from './types';
import { CURRENT_USER, FILTER_CATEGORIES, INITIAL_TRIPS } from './mockData';
import { PhoneFrame } from './components/PhoneFrame';
import { BottomSheet } from './components/BottomSheet';
import { TripCard } from './components/TripCard';
import { PublishTab } from './components/PublishTab';
import { MyTripsTab } from './components/MyTripsTab';

const STORAGE_KEY = 'xujc_carpool_trips_v1';

type ActiveTab = 'hall' | 'publish' | 'mine';

type SheetState =
  | { type: 'none' }
  | { type: 'confirm_join'; trip: CarpoolTrip }
  | { type: 'show_wechat'; trip: CarpoolTrip; justJoined?: boolean }
  | { type: 'confirm_cancel'; trip: CarpoolTrip; mode: 'cancel' | 'revoke' };

export const App: React.FC = () => {
  const [trips, setTrips] = useState<CarpoolTrip[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Fallback to initial mock data
    }
    return INITIAL_TRIPS;
  });

  const [activeTab, setActiveTab] = useState<ActiveTab>('hall');
  const [selectedFilter, setSelectedFilter] = useState<FilterCategory>('全部');
  const [sheetState, setSheetState] = useState<SheetState>({ type: 'none' });
  const [copiedWechat, setCopiedWechat] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(trips));
    } catch {
      // Ignore storage quota errors
    }
  }, [trips]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 2600);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const filteredTrips = useMemo(() => {
    if (selectedFilter === '全部') return trips;
    return trips.filter((trip) => trip.categories.includes(selectedFilter));
  }, [trips, selectedFilter]);

  const myActiveCount = useMemo(
    () => trips.filter((t) => t.isJoinedByMe || t.isPublishedByMe).length,
    [trips]
  );

  // Confirm joining a carpool trip
  const handleConfirmJoin = (trip: CarpoolTrip) => {
    let updatedTripRef: CarpoolTrip = trip;

    setTrips((prev) =>
      prev.map((item) => {
        if (item.id !== trip.id) return item;
        if (item.isJoinedByMe || item.currentSeats >= item.totalSeats) return item;

        const updated: CarpoolTrip = {
          ...item,
          currentSeats: item.currentSeats + 1,
          isJoinedByMe: true,
          passengers: [...item.passengers, CURRENT_USER.avatar],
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

  // Copy WeChat ID to clipboard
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

  // Publish new trip
  const handlePublishTrip = (newTrip: CarpoolTrip) => {
    setTrips((prev) => [newTrip, ...prev]);
    setSelectedFilter('全部');
    setActiveTab('hall');
    showToast('发布成功，已置顶展示在拼车大厅');
  };

  // Confirm cancel joined trip or revoke published trip
  const handleExecuteCancelOrRevoke = (
    trip: CarpoolTrip,
    mode: 'cancel' | 'revoke'
  ) => {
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
            isJoinedByMe: false,
            passengers: item.passengers.filter((p) => p.id !== CURRENT_USER.id),
          };
        })
      );
      showToast('已取消拼车，座位余量已同步恢复');
    }
    setSheetState({ type: 'none' });
  };

  // Reset demo data for live presentation
  const handleResetDemo = () => {
    localStorage.removeItem(STORAGE_KEY);
    setTrips(INITIAL_TRIPS);
    setSelectedFilter('全部');
    setActiveTab('hall');
    setSheetState({ type: 'none' });
    showToast('已重置为预置演示数据');
  };

  return (
    <PhoneFrame onResetDemo={handleResetDemo}>
      {/* Floating Toast Notification inside iPhone screen */}
      {toastMessage && (
        <div className="absolute top-3 left-1/2 z-50 w-max max-w-[86%] px-4 py-2 rounded-full bg-[#18181B]/92 backdrop-blur-md text-white text-xs font-medium shadow-[0_8px_24px_rgba(0,0,0,0.18)] flex items-center gap-1.5 animate-toast-in pointer-events-none">
          <Sparkles className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
          <span className="truncate">{toastMessage}</span>
        </div>
      )}

      {/* TAB 1: 拼车大厅 */}
      {activeTab === 'hall' && (
        <div className="flex-1 overflow-y-auto no-scrollbar pb-28">
          {/* Frosted Sticky Header + Campus Auth Bar + Filter Pills */}
          <div className="sticky top-0 z-20 bg-white/80 backdrop-blur-xl border-b border-black/[0.03] pt-[max(0.875rem,env(safe-area-inset-top))] sm:pt-2 pb-3">
            <div className="px-5 flex items-center justify-between mb-2.5">
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-[21px] font-bold text-[#18181B] tracking-tight">
                    嘉庚拼车
                  </h1>
                  <span className="px-1.5 py-0.5 rounded-md bg-sky-50 text-sky-600 text-[10px] font-semibold tracking-wide">
                    XUJC
                  </span>
                </div>
                <p className="text-[11px] text-zinc-400 mt-0.5">
                  厦大嘉庚学院校友互助顺路出行
                </p>
              </div>

              {/* Campus Student ID Auth Badge */}
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-emerald-50/90 border border-emerald-100 text-emerald-700">
                <ShieldCheck className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                <span className="text-[11px] font-semibold">
                  已通过嘉庚学号认证
                </span>
              </div>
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

          {/* Subtle Ferry Tip Banner */}
          <div className="px-4 pt-3">
            <div className="px-3.5 py-2.5 rounded-2xl bg-white border border-black/[0.04] shadow-[0_4px_20px_rgba(0,0,0,0.02)] flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 text-zinc-600 min-w-0">
                <span className="w-6 h-6 rounded-full bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                  <Ship className="w-3.5 h-3.5" />
                </span>
                <span className="truncate">
                  漳州港快艇每 15 分钟一班，北门拼的士约 8 分钟直达
                </span>
              </div>
              <span className="text-[11px] font-semibold text-[#0EA5E9] shrink-0 ml-2 tabular-nums">
                {filteredTrips.length} 条行程
              </span>
            </div>
          </div>

          {/* Carpool Cards List */}
          <div className="px-4 pt-3 space-y-3">
            {filteredTrips.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 border border-black/[0.04] text-center">
                <p className="text-sm font-medium text-zinc-600">
                  暂无「{selectedFilter}」方向的拼车
                </p>
                <p className="text-xs text-zinc-400 mt-1 mb-4">
                  你可以主动发起一条，顺路校友很快就会响应
                </p>
                <button
                  onClick={() => setActiveTab('publish')}
                  className="px-4 py-2 rounded-xl bg-[#18181B] text-white text-xs font-medium active:scale-[0.98] transition-all cursor-pointer"
                >
                  去发布行程
                </button>
              </div>
            ) : (
              filteredTrips.map((trip) => (
                <TripCard
                  key={trip.id}
                  trip={trip}
                  onJoinClick={(t) => {
                    setCopiedWechat(false);
                    setSheetState({ type: 'confirm_join', trip: t });
                  }}
                  onViewWechatClick={(t) => {
                    setCopiedWechat(false);
                    setSheetState({ type: 'show_wechat', trip: t });
                  }}
                />
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 2: 发布行程 */}
      {activeTab === 'publish' && (
        <PublishTab currentUser={CURRENT_USER} onPublish={handlePublishTrip} />
      )}

      {/* TAB 3: 我的行程 */}
      {activeTab === 'mine' && (
        <MyTripsTab
          currentUser={CURRENT_USER}
          trips={trips}
          onShowWechat={(t) => {
            setCopiedWechat(false);
            setSheetState({ type: 'show_wechat', trip: t });
          }}
          onCancelOrRevokeRequest={(t, mode) =>
            setSheetState({ type: 'confirm_cancel', trip: t, mode })
          }
          onGoToHall={() => setActiveTab('hall')}
        />
      )}

      {/* Floating Capsule Frosted Dock (3 Fixed Tabs) */}
      <div className="absolute bottom-[max(1rem,env(safe-area-inset-bottom))] sm:bottom-5 left-5 right-5 z-30">
        <nav className="h-[60px] px-6 rounded-full bg-white/85 backdrop-blur-xl border border-black/[0.05] shadow-[0_8px_30px_rgba(0,0,0,0.08)] flex items-center justify-between">
          {/* Tab 1: Hall */}
          <button
            onClick={() => setActiveTab('hall')}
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

          {/* Tab 2: Raised Circular Charcoal Publish Button */}
          <button
            onClick={() => setActiveTab('publish')}
            aria-label="发布行程"
            className={`-mt-5 flex flex-col items-center justify-center active:scale-[0.94] transition-all duration-150 cursor-pointer group`}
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

          {/* Tab 3: My Trips */}
          <button
            onClick={() => setActiveTab('mine')}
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
                  发起人：{sheetState.trip.hostName}（{sheetState.trip.hostCollege}）
                </span>
                <span className="text-emerald-600 font-medium tabular-nums">
                  加入后 {sheetState.trip.currentSeats + 1}/{sheetState.trip.totalSeats} 人
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2 text-[11px] text-zinc-400 leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
              <span>
                双方均已完成嘉庚学院学号实名核验。上车后请按实际打表或平台账单 AA 平摊车费。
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
