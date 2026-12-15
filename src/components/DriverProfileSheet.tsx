import React from 'react';
import { ShieldCheck, Car, Star, CheckCircle2, Award } from 'lucide-react';
import { DriverProfile } from '../types';
import { BottomSheet } from './BottomSheet';

interface DriverProfileSheetProps {
  driver: DriverProfile | null;
  onClose: () => void;
}

export const DriverProfileSheet: React.FC<DriverProfileSheetProps> = ({
  driver,
  onClose,
}) => {
  return (
    <BottomSheet
      open={Boolean(driver)}
      onClose={onClose}
      title="司机安全与资质档案"
      subtitle="嘉庚校园出行安全中心 · 多重实名证件定期复核"
      maxHeightClass="max-h-[88%]"
    >
      {driver && (
        <div className="space-y-4">
          {/* 1. Driver Basic Identity + Vehicle Card */}
          <div className="p-4 rounded-2xl bg-[#F7F8FA] border border-black/[0.03] space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center text-lg font-bold shrink-0 ${driver.avatar.bgClass} ${driver.avatar.textClass}`}
                >
                  {driver.avatar.label}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[16px] font-bold text-[#18181B]">
                      {driver.name}
                    </span>
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                        driver.gender === 'female'
                          ? 'bg-rose-50 text-rose-600'
                          : 'bg-sky-50 text-sky-600'
                      }`}
                    >
                      {driver.gender === 'female' ? '♀ 女司机' : '♂ 男司机'}
                    </span>
                    <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 text-[11px] font-semibold">
                      <ShieldCheck className="w-3 h-3" />
                      {driver.identityTag}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 mt-1">
                    最近一次发车前人脸核验：今日已通过
                  </p>
                </div>
              </div>
            </div>

            {/* Vehicle & Masked License Plate */}
            <div className="pt-2.5 border-t border-black/[0.04] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs text-zinc-600 min-w-0">
                <Car className="w-4 h-4 text-zinc-400 shrink-0" />
                <span className="font-medium text-[#18181B] truncate">
                  {driver.carModel}
                </span>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-800 text-xs font-bold tracking-wider tabular-nums shrink-0">
                {driver.plateNumber}
              </span>
            </div>
          </div>

          {/* 2. Core Fulfillment Metrics Dashboard */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="p-3 rounded-2xl bg-white border border-black/[0.04] shadow-[0_2px_12px_rgba(0,0,0,0.02)] text-center">
              <div className="text-[17px] font-bold text-[#18181B] tabular-nums">
                {driver.completedOrders}
                <span className="text-xs font-normal text-zinc-400 ml-0.5">次</span>
              </div>
              <div className="text-[11px] text-zinc-400 mt-0.5">已安全接单</div>
            </div>

            <div className="p-3 rounded-2xl bg-white border border-black/[0.04] shadow-[0_2px_12px_rgba(0,0,0,0.02)] text-center">
              <div className="text-[17px] font-bold text-emerald-600 tabular-nums">
                {driver.positiveRate}
              </div>
              <div className="text-[11px] text-zinc-400 mt-0.5">校友好评率</div>
            </div>

            <div className="p-3 rounded-2xl bg-white border border-black/[0.04] shadow-[0_2px_12px_rgba(0,0,0,0.02)] text-center">
              <div className="text-[17px] font-bold text-[#18181B] tabular-nums">
                {driver.drivingYears}
                <span className="text-xs font-normal text-zinc-400 ml-0.5">年</span>
              </div>
              <div className="text-[11px] text-zinc-400 mt-0.5">实际安全驾龄</div>
            </div>
          </div>

          {/* 3. 5-Item Qualification Verification Checklist */}
          <div className="p-4 rounded-2xl bg-white border border-black/[0.04] shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs font-bold text-[#18181B] flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-[#10B981]" />
                安全资质核验清单
              </span>
              <span className="text-[11px] font-semibold text-emerald-600">
                {driver.verifications.length} 项全部通过
              </span>
            </div>

            <div className="divide-y divide-black/[0.03]">
              {driver.verifications.map((item) => (
                <div
                  key={item}
                  className="py-2 flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2 text-zinc-700 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                    <span>{item}</span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-semibold">
                    已核验
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 4. Historical Campus Passenger Reviews */}
          <div className="space-y-2.5">
            <div className="text-xs font-bold text-[#18181B] px-0.5">
              乘客历史评价（{driver.reviews.length}）
            </div>
            {driver.reviews.map((rev) => (
              <div
                key={rev.id}
                className="p-3.5 rounded-2xl bg-[#F7F8FA] border border-black/[0.03] space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-semibold text-[#18181B]">
                      {rev.author}
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-white text-[10px] text-zinc-500">
                      {rev.college}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="flex items-center text-amber-400">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-3 h-3 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                    <span className="text-[10px] text-zinc-400">{rev.date}</span>
                  </div>
                </div>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  {rev.content}
                </p>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full py-3 rounded-2xl bg-[#18181B] text-white text-sm font-semibold active:scale-[0.98] transition-all cursor-pointer"
          >
            关闭档案
          </button>
        </div>
      )}
    </BottomSheet>
  );
};
