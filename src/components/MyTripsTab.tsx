import React, { useState } from 'react';
import {
  ShieldCheck,
  Copy,
  Trash2,
  Compass,
  Sparkles,
  LogOut,
  RefreshCw,
} from 'lucide-react';
import { CarpoolTrip, CurrentUser, DriverProfile } from '../types';
import { TagBadge } from './TagBadge';

interface MyTripsTabProps {
  currentUser: CurrentUser;
  trips: CarpoolTrip[];
  onShowWechat: (trip: CarpoolTrip) => void;
  onViewDriver: (driver: DriverProfile) => void;
  onCancelOrRevokeRequest: (trip: CarpoolTrip, mode: 'cancel' | 'revoke') => void;
  onGoToHall: () => void;
  onSwitchAccount: () => void;
  onLogout: () => void;
}

export const MyTripsTab: React.FC<MyTripsTabProps> = ({
  currentUser,
  trips,
  onShowWechat,
  onViewDriver,
  onCancelOrRevokeRequest,
  onGoToHall,
  onSwitchAccount,
  onLogout,
}) => {
  const [subTab, setSubTab] = useState<'joined' | 'published'>('joined');

  const joinedTrips = trips.filter(
    (t) =>
      t.joinedUserIds.includes(currentUser.id) &&
      t.publishedByUserId !== currentUser.id
  );
  const publishedTrips = trips.filter(
    (t) => t.publishedByUserId === currentUser.id
  );
  const activeList = subTab === 'joined' ? joinedTrips : publishedTrips;

  const totalHistoryCount =
    currentUser.completedTripsCount + joinedTrips.length + publishedTrips.length;

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar pb-28">
      {/* Sticky Header */}
      <div className="sticky top-0 z-20 px-5 pt-[max(0.875rem,env(safe-area-inset-top))] sm:pt-2 pb-3 bg-white/80 backdrop-blur-xl border-b border-black/[0.03] flex items-center justify-between">
        <h1 className="text-[20px] font-bold text-[#18181B] tracking-tight">
          我的行程
        </h1>
        <button
          type="button"
          onClick={onLogout}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-zinc-100 hover:bg-zinc-200/80 text-zinc-600 text-[11px] font-medium active:scale-[0.96] transition-all cursor-pointer"
        >
          <LogOut className="w-3 h-3" />
          <span>退出登录</span>
        </button>
      </div>

      <div className="px-4 pt-3.5 space-y-4">
        {/* Student Identity Card */}
        <div className="bg-white rounded-2xl p-4 border border-black/[0.04] shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center text-lg font-bold shrink-0 ${currentUser.avatar.bgClass} ${currentUser.avatar.textClass}`}
              >
                {currentUser.avatar.label}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-[16px] font-bold text-[#18181B]">
                    {currentUser.name}
                  </span>
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-semibold ${
                      currentUser.gender === 'female'
                        ? 'bg-rose-50 text-rose-600'
                        : 'bg-sky-50 text-sky-600'
                    }`}
                  >
                    {currentUser.gender === 'female' ? '♀ 女' : '♂ 男'}
                  </span>
                  <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-semibold">
                    <ShieldCheck className="w-3 h-3" />
                    学号已认证
                  </span>
                </div>
                <p className="text-xs text-zinc-400 mt-1 tabular-nums truncate">
                  厦大嘉庚学院 · {currentUser.college} ({currentUser.studentId})
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onSwitchAccount}
              className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#F7F8FA] hover:bg-zinc-100 border border-black/[0.04] text-xs font-semibold text-[#18181B] active:scale-[0.96] transition-all cursor-pointer"
            >
              <RefreshCw className="w-3 h-3 text-zinc-500" />
              <span>切换账号</span>
            </button>
          </div>

          {/* Stats Strip */}
          <div className="grid grid-cols-3 gap-2 mt-4 pt-3.5 border-t border-black/[0.04]">
            <div className="text-center">
              <div className="text-[17px] font-bold text-[#18181B] tabular-nums">
                {totalHistoryCount}
              </div>
              <div className="text-[11px] text-zinc-400 mt-0.5">历史拼车(次)</div>
            </div>
            <div className="text-center border-x border-black/[0.04]">
              <div className="text-[17px] font-bold text-[#18181B] tabular-nums">
                100%
              </div>
              <div className="text-[11px] text-zinc-400 mt-0.5">准点守约率</div>
            </div>
            <div className="text-center">
              <div className="text-[17px] font-bold text-emerald-600 tabular-nums">
                ¥{currentUser.savedMoney + joinedTrips.length * 18}
              </div>
              <div className="text-[11px] text-zinc-400 mt-0.5">累计省下路费</div>
            </div>
          </div>
        </div>

        {/* Sub-tab Segmented Control */}
        <div className="bg-zinc-200/60 p-1 rounded-2xl grid grid-cols-2 gap-1">
          <button
            onClick={() => setSubTab('joined')}
            className={`py-2 rounded-xl text-[13px] font-semibold transition-all duration-150 cursor-pointer ${
              subTab === 'joined'
                ? 'bg-white text-[#18181B] shadow-xs'
                : 'text-zinc-500 hover:text-zinc-700'
            }`}
          >
            我加入的 ({joinedTrips.length})
          </button>
          <button
            onClick={() => setSubTab('published')}
            className={`py-2 rounded-xl text-[13px] font-semibold transition-all duration-150 cursor-pointer ${
              subTab === 'published'
                ? 'bg-white text-[#18181B] shadow-xs'
                : 'text-zinc-500 hover:text-zinc-700'
            }`}
          >
            我发布的 ({publishedTrips.length})
          </button>
        </div>

        {/* List of My Trips */}
        {activeList.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 border border-black/[0.04] shadow-[0_4px_20px_rgba(0,0,0,0.03)] text-center">
            <div className="w-11 h-11 rounded-2xl bg-zinc-100 text-zinc-400 flex items-center justify-center mx-auto mb-3">
              <Compass className="w-5 h-5" />
            </div>
            <p className="text-sm font-medium text-zinc-700">
              {subTab === 'joined' ? '还没有加入的拼车行程' : '还没有发布过拼车行程'}
            </p>
            <p className="text-xs text-zinc-400 mt-1 mb-4">
              去拼车大厅看看顺路的校友吧
            </p>
            <button
              onClick={onGoToHall}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#18181B] text-white text-xs font-medium active:scale-[0.98] transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              前往拼车大厅
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {activeList.map((trip) => (
              <div
                key={trip.id}
                className="bg-white rounded-2xl p-4 border border-black/[0.04] shadow-[0_4px_20px_rgba(0,0,0,0.03)]"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-baseline gap-2">
                    <span className="text-[20px] font-bold text-[#18181B] tabular-nums">
                      {trip.time}
                    </span>
                    <span className="text-xs text-zinc-500 bg-zinc-100 px-2 py-0.5 rounded-md">
                      {trip.dateLabel}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-600 tabular-nums">
                      已拼 {trip.currentSeats}/{trip.totalSeats}人
                    </span>
                    {trip.tags.slice(0, 1).map((t) => (
                      <TagBadge key={t} tag={t} />
                    ))}
                  </div>
                </div>

                <div className="flex items-stretch gap-3 mb-3">
                  <div className="flex flex-col items-center py-1 shrink-0">
                    <span className="w-2.5 h-2.5 rounded-full border-[2.5px] border-[#10B981] bg-white" />
                    <span className="flex-1 w-px border-l-[1.5px] border-dashed border-zinc-200 my-1 min-h-[12px]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#18181B]" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between gap-1.5 min-w-0">
                    <div className="text-[14px] font-semibold text-[#18181B] truncate">
                      {trip.from}
                    </div>
                    <div className="text-[14px] font-semibold text-[#18181B] truncate">
                      {trip.to}
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-black/[0.04] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onViewDriver(trip.driver)}
                    className="text-xs text-zinc-500 truncate min-w-0 hover:text-[#18181B] text-left cursor-pointer"
                  >
                    {subTab === 'joined' ? (
                      <>
                        <span className="font-medium text-zinc-700 underline decoration-zinc-300 underline-offset-2">
                          {trip.driver.name}
                        </span>{' '}
                        ·{' '}
                        <span className="font-semibold text-[#18181B] tabular-nums">
                          ¥{trip.pricePerPerson}
                        </span>
                        /人
                      </>
                    ) : (
                      <>
                        预估{' '}
                        <span className="font-semibold text-[#18181B] tabular-nums">
                          ¥{trip.pricePerPerson}
                        </span>
                        /人
                      </>
                    )}
                  </button>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() =>
                        onCancelOrRevokeRequest(
                          trip,
                          subTab === 'joined' ? 'cancel' : 'revoke'
                        )
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100/80 text-rose-600 text-xs font-medium whitespace-nowrap active:scale-[0.97] transition-all duration-150 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5 shrink-0" />
                      {subTab === 'joined' ? '取消拼车' : '撤销发布'}
                    </button>

                    <button
                      onClick={() => onShowWechat(trip)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#18181B] text-white text-xs font-medium whitespace-nowrap active:scale-[0.97] transition-all duration-150 cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5 shrink-0" />
                      微信号
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
