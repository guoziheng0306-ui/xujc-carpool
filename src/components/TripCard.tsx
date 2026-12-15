import React from 'react';
import {
  Plus,
  ShieldCheck,
  Check,
  MessageCircle,
  ChevronRight,
  Lock,
} from 'lucide-react';
import { CarpoolTrip, CurrentUser, DriverProfile } from '../types';
import { TagBadge } from './TagBadge';

interface TripCardProps {
  trip: CarpoolTrip;
  currentUser: CurrentUser | null;
  showFemalePriorityBadge?: boolean;
  onJoinClick: (trip: CarpoolTrip) => void;
  onViewWechatClick: (trip: CarpoolTrip) => void;
  onViewDriverClick: (driver: DriverProfile) => void;
}

export const TripCard: React.FC<TripCardProps> = ({
  trip,
  currentUser,
  showFemalePriorityBadge = false,
  onJoinClick,
  onViewWechatClick,
  onViewDriverClick,
}) => {
  const remaining = Math.max(0, trip.totalSeats - trip.currentSeats);
  const isFull = remaining === 0;
  const isPublishedByMe = Boolean(
    currentUser && trip.publishedByUserId === currentUser.id
  );
  const isJoinedByMe = Boolean(
    currentUser && trip.joinedUserIds.includes(currentUser.id)
  );
  const isFemaleOnly = trip.tags.includes('仅限女生');
  const isBlockedForMale = Boolean(
    currentUser && currentUser.gender === 'male' && isFemaleOnly
  );

  const driver = trip.driver;

  return (
    <div
      className={`bg-white rounded-2xl p-4 border transition-all duration-150 hover:shadow-[0_6px_24px_rgba(0,0,0,0.045)] ${
        showFemalePriorityBadge
          ? 'border-rose-200/70 shadow-[0_4px_20px_rgba(244,63,94,0.04)]'
          : 'border-black/[0.04] shadow-[0_4px_20px_rgba(0,0,0,0.03)]'
      }`}
    >
      {/* Female Driver Priority Recommendation Pill */}
      {showFemalePriorityBadge && (
        <div className="mb-2.5 flex items-center justify-between">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-600 border border-rose-100 text-[11px] font-semibold">
            <span>👩 女司机 · 优先推荐</span>
          </span>
          <span className="text-[11px] text-rose-400 font-medium">
            {driver.carModel.split(' ')[1] || driver.carModel}
          </span>
        </div>
      )}

      {/* Top Row: Departure Time + Status & Preference Pills */}
      <div className="flex items-center justify-between gap-2 mb-3.5">
        <div className="flex items-baseline gap-2">
          <span className="text-[23px] font-bold tracking-tight text-[#18181B] tabular-nums leading-none">
            {trip.time}
          </span>
          <span className="text-xs font-medium text-zinc-500 bg-zinc-100/90 px-2 py-0.5 rounded-md">
            {trip.dateLabel}
          </span>
        </div>

        <div className="flex items-center flex-wrap justify-end gap-1.5">
          {isFull ? (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-zinc-100 text-zinc-400">
              已拼满
            </span>
          ) : (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-600">
              缺{remaining}人
            </span>
          )}
          {trip.tags.slice(0, 3).map((tag) => (
            <TagBadge key={tag} tag={tag} />
          ))}
        </div>
      </div>

      {/* Middle Row: Route Vertical Timeline */}
      <div className="flex items-stretch gap-3 mb-3">
        <div className="flex flex-col items-center py-1 shrink-0">
          <span className="w-2.5 h-2.5 rounded-full border-[2.5px] border-[#10B981] bg-white shrink-0" />
          <span className="flex-1 w-px border-l-[1.5px] border-dashed border-zinc-200 my-1 min-h-[14px]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#18181B] shrink-0" />
        </div>

        <div className="flex-1 flex flex-col justify-between gap-2 min-w-0">
          <div className="text-[15px] font-semibold text-[#18181B] truncate leading-snug">
            {trip.from}
          </div>
          <div className="text-[15px] font-semibold text-[#18181B] truncate leading-snug">
            {trip.to}
          </div>
        </div>
      </div>

      {/* Optional Note */}
      {trip.note && (
        <div className="mb-3 px-2.5 py-1.5 rounded-xl bg-[#F7F8FA] text-[12px] text-zinc-500 truncate">
          {trip.note}
        </div>
      )}

      {/* Driver Qualification & Safety Strip (Clickable to open Driver Profile Bottom Sheet) */}
      <button
        type="button"
        onClick={() => onViewDriverClick(driver)}
        className="w-full mb-3 px-3 py-2 rounded-xl bg-[#F7F8FA] hover:bg-zinc-100/80 border border-black/[0.03] flex items-center justify-between gap-2 text-left active:scale-[0.99] transition-all duration-150 cursor-pointer group"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${driver.avatar.bgClass} ${driver.avatar.textClass}`}
          >
            {driver.avatar.label}
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-[#18181B] truncate">
                {driver.name}
              </span>
              <span
                className={`inline-flex items-center px-1.5 py-0.2 rounded text-[10px] font-semibold shrink-0 ${
                  driver.gender === 'female'
                    ? 'bg-rose-50 text-rose-600'
                    : 'bg-sky-50 text-sky-600'
                }`}
              >
                {driver.gender === 'female' ? '♀ 女' : '♂ 男'}
              </span>
              <span className="inline-flex items-center gap-0.5 px-1.5 py-0.2 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-semibold shrink-0">
                <ShieldCheck className="w-2.5 h-2.5" />
                已核验
              </span>
            </div>
            <div className="text-[11px] text-zinc-400 tabular-nums truncate mt-0.5">
              已接{driver.completedOrders}单 · 好评{driver.positiveRate} · {driver.plateNumber}
            </div>
          </div>
        </div>

        <span className="inline-flex items-center gap-0.5 text-[11px] font-medium text-zinc-400 group-hover:text-[#18181B] shrink-0 transition-colors">
          <span>查看资质</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </span>
      </button>

      {/* Seat Visualization + College Info */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center">
          <div className="flex items-center -space-x-1.5">
            {trip.passengers.map((p, i) => (
              <div
                key={`${p.id}-${i}`}
                className={`w-6 h-6 rounded-full ring-2 ring-white flex items-center justify-center text-[11px] font-semibold ${p.bgClass} ${p.textClass}`}
                title="已加入同学"
              >
                {p.label}
              </div>
            ))}
          </div>

          {remaining > 0 && (
            <div className="flex items-center gap-1 ml-1.5">
              {Array.from({ length: remaining }).map((_, idx) => (
                <div
                  key={idx}
                  className="w-6 h-6 rounded-full border border-dashed border-zinc-300 bg-zinc-50/70 text-zinc-400 flex items-center justify-center"
                  title="空余座位"
                >
                  <Plus className="w-3 h-3 stroke-[2.2]" />
                </div>
              ))}
            </div>
          )}

          <span className="ml-2 text-[11px] text-zinc-400 tabular-nums">
            {trip.currentSeats}/{trip.totalSeats}座
          </span>
        </div>

        <span className="px-2 py-0.5 rounded-md bg-zinc-100/90 text-[11px] text-zinc-500 shrink-0">
          {trip.hostCollege}
        </span>
      </div>

      {/* Bottom Row: Price & Action CTA */}
      <div className="pt-3 border-t border-black/[0.04] flex items-center justify-between">
        <div className="text-xs text-zinc-400 flex items-baseline gap-1">
          <span>约</span>
          <span className="text-[19px] font-bold text-[#18181B] tabular-nums tracking-tight">
            ¥{trip.pricePerPerson}
          </span>
          <span>/人</span>
        </div>

        {isPublishedByMe ? (
          <button
            onClick={() => onViewWechatClick(trip)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-zinc-100 text-zinc-700 text-[13px] font-medium active:scale-[0.98] transition-all duration-150 cursor-pointer"
          >
            <span>我发布的</span>
          </button>
        ) : isJoinedByMe ? (
          <button
            onClick={() => onViewWechatClick(trip)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 text-emerald-700 text-[13px] font-semibold active:scale-[0.98] transition-all duration-150 cursor-pointer"
          >
            <Check className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>已加入 · 微信</span>
          </button>
        ) : isBlockedForMale ? (
          <button
            disabled
            title="当前登录为男学生账号，仅限女生行程不可加入"
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-zinc-100 text-zinc-400 text-[12px] font-medium cursor-not-allowed"
          >
            <Lock className="w-3 h-3" />
            <span>仅限女生加入</span>
          </button>
        ) : isFull ? (
          <button
            disabled
            className="px-4 py-2 rounded-xl bg-zinc-100 text-zinc-400 text-[13px] font-medium cursor-not-allowed"
          >
            已拼满
          </button>
        ) : (
          <button
            onClick={() => onJoinClick(trip)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#18181B] hover:bg-zinc-800 text-white text-[13px] font-medium shadow-[0_2px_10px_rgba(24,24,27,0.16)] active:scale-[0.97] transition-all duration-150 cursor-pointer"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>加入拼车</span>
          </button>
        )}
      </div>
    </div>
  );
};
