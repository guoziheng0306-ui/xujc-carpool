import React, { useState } from 'react';
import {
  ArrowUpDown,
  Calendar,
  Clock,
  Users,
  Coins,
  Sparkles,
  MessageSquare,
} from 'lucide-react';
import { CarpoolTrip, CurrentUser, PreferenceTag } from '../types';
import { buildDriverProfileForUser, inferCategories } from '../mockData';

interface PublishTabProps {
  currentUser: CurrentUser;
  onPublish: (newTrip: CarpoolTrip) => void;
}

const QUICK_ORIGINS = [
  { label: '北门', value: '嘉庚北门' },
  { label: '中门', value: '嘉庚中门' },
  { label: '南门', value: '嘉庚南门' },
  { label: '敬贤园区', value: '敬贤园区' },
  { label: '凌云园区', value: '凌云园区' },
];

const QUICK_DESTINATIONS = [
  { label: '漳州港码头', value: '漳州港码头' },
  { label: '漳州站', value: '漳州站' },
  { label: '高崎机场', value: '厦门高崎机场 T4' },
  { label: '厦门北站', value: '厦门北站' },
  { label: '中山路', value: '厦门中山路' },
];

const PREFERENCE_OPTIONS: { tag: PreferenceTag; activeClass: string }[] = [
  { tag: '仅限女生', activeClass: 'bg-rose-50 text-rose-600 ring-1 ring-rose-200' },
  { tag: '不介意抽烟', activeClass: 'bg-violet-50 text-violet-600 ring-1 ring-violet-200' },
  { tag: '大件行李', activeClass: 'bg-sky-50 text-sky-600 ring-1 ring-sky-200' },
  { tag: '可微调时间', activeClass: 'bg-teal-50 text-teal-600 ring-1 ring-teal-200' },
  { tag: '急拼', activeClass: 'bg-amber-50 text-amber-600 ring-1 ring-amber-200' },
  { tag: 'AA制', activeClass: 'bg-zinc-200/70 text-zinc-800 ring-1 ring-zinc-300' },
];

const PRICE_PRESETS = [
  { label: '码头 ¥5', price: '5' },
  { label: '漳州站 ¥20', price: '20' },
  { label: '岛内 ¥30', price: '30' },
  { label: '北站/机场 ¥45', price: '45' },
];

export const PublishTab: React.FC<PublishTabProps> = ({ currentUser, onPublish }) => {
  const [from, setFrom] = useState('嘉庚北门');
  const [to, setTo] = useState('漳州港码头');
  const [dateChoice, setDateChoice] = useState<'今天' | '明天' | '自定义'>('今天');
  const [customDate, setCustomDate] = useState('2026-12-17');
  const [time, setTime] = useState('15:30');
  const [totalSeats, setTotalSeats] = useState(4);
  const [currentSeats, setCurrentSeats] = useState(1);
  const [price, setPrice] = useState('5');
  const [selectedTags, setSelectedTags] = useState<PreferenceTag[]>(
    currentUser.gender === 'female' ? ['仅限女生', 'AA制'] : ['AA制', '可微调时间']
  );
  const [wechatId, setWechatId] = useState(currentUser.wechatId);
  const [note, setNote] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSwapRoute = () => {
    setFrom(to);
    setTo(from);
  };

  const handleTotalSeatsChange = (num: number) => {
    setTotalSeats(num);
    if (currentSeats >= num) {
      setCurrentSeats(num - 1);
    }
  };

  const toggleTag = (tag: PreferenceTag) => {
    if (tag === '仅限女生' && currentUser.gender === 'male') {
      return;
    }
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [tag, ...prev]
    );
  };

  const formatDateLabel = (): { dateLabel: string; rawDate: string } => {
    if (dateChoice === '今天') {
      return { dateLabel: '今天', rawDate: '2026-12-15' };
    }
    if (dateChoice === '明天') {
      return { dateLabel: '明天', rawDate: '2026-12-16' };
    }
    const parts = customDate.split('-');
    const shortLabel =
      parts.length === 3 ? `${Number(parts[1])}月${Number(parts[2])}日` : customDate;
    return { dateLabel: shortLabel, rawDate: customDate };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!from.trim() || !to.trim()) {
      setErrorMsg('请填写起点与终点');
      return;
    }
    if (!wechatId.trim()) {
      setErrorMsg('请填写联系微信号，方便拼友联系你');
      return;
    }
    const numericPrice = Math.max(1, Number(price) || 0);
    setErrorMsg('');

    const { dateLabel, rawDate } = formatDateLabel();
    const companionColors = [
      { bgClass: 'bg-sky-100', textClass: 'text-sky-700', label: '友' },
      { bgClass: 'bg-amber-100', textClass: 'text-amber-700', label: '伴' },
      { bgClass: 'bg-violet-100', textClass: 'text-violet-700', label: '同' },
      { bgClass: 'bg-rose-100', textClass: 'text-rose-700', label: '行' },
    ];

    const passengers = [
      currentUser.avatar,
      ...Array.from({ length: Math.max(0, currentSeats - 1) }).map((_, i) => ({
        id: `comp-${Date.now()}-${i}`,
        ...companionColors[i % companionColors.length],
      })),
    ];

    const newTrip: CarpoolTrip = {
      id: `trip-${Date.now()}`,
      from: from.trim(),
      to: to.trim(),
      dateLabel,
      rawDate,
      time: time || '15:30',
      totalSeats,
      currentSeats,
      pricePerPerson: numericPrice,
      hostName: currentUser.name,
      hostCollege: currentUser.college,
      wechatId: wechatId.trim(),
      tags: selectedTags.length > 0 ? selectedTags : ['AA制'],
      categories: inferCategories(from.trim(), to.trim()),
      note: note.trim() || undefined,
      passengers,
      driver: buildDriverProfileForUser(currentUser),
      joinedUserIds: [],
      publishedByUserId: currentUser.id,
      createdAt: Date.now(),
    };

    onPublish(newTrip);
  };

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar pb-28">
      {/* Sticky Frosted Header */}
      <div className="sticky top-0 z-20 px-5 pt-[max(0.875rem,env(safe-area-inset-top))] sm:pt-2 pb-3 bg-white/80 backdrop-blur-xl border-b border-black/[0.03]">
        <h1 className="text-[20px] font-bold text-[#18181B] tracking-tight">
          发布拼车行程
        </h1>
        <p className="text-xs text-zinc-500 mt-0.5">
          以「{currentUser.name} · {currentUser.college}」实名身份发布
        </p>
      </div>

      <form onSubmit={handleSubmit} className="px-4 pt-3.5 space-y-3.5">
        {/* Card 1: Origin & Destination */}
        <div className="bg-white rounded-2xl p-4 border border-black/[0.04] shadow-[0_4px_20px_rgba(0,0,0,0.03)] relative">
          <div className="mb-3.5">
            <div className="flex items-center justify-between mb-1.5">
              <label className="flex items-center gap-2 text-xs font-medium text-zinc-500">
                <span className="w-2.5 h-2.5 rounded-full border-[2.5px] border-[#10B981] bg-white" />
                出发起点
              </label>
            </div>
            <input
              type="text"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              placeholder="输入或选择校园起点"
              className="w-full px-3 py-2 rounded-xl bg-[#F7F8FA] text-[14px] font-medium text-[#18181B] placeholder:text-zinc-400 focus:outline-none focus:ring-1 focus:ring-[#18181B]/20"
            />
            <div className="flex flex-wrap gap-1.5 mt-2">
              {QUICK_ORIGINS.map((item) => {
                const active = from === item.value;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setFrom(item.value)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-medium active:scale-[0.96] transition-all duration-150 cursor-pointer ${
                      active
                        ? 'bg-[#18181B] text-white'
                        : 'bg-zinc-100/90 text-zinc-600 hover:bg-zinc-200/70'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative flex items-center my-2">
            <div className="flex-1 border-t border-black/[0.04]" />
            <button
              type="button"
              onClick={handleSwapRoute}
              className="mx-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-zinc-100 hover:bg-zinc-200/70 text-[11px] font-medium text-zinc-600 active:scale-[0.95] transition-all duration-150 cursor-pointer"
            >
              <ArrowUpDown className="w-3 h-3" />
              互换返校
            </button>
            <div className="flex-1 border-t border-black/[0.04]" />
          </div>

          <div>
            <label className="flex items-center gap-2 text-xs font-medium text-zinc-500 mb-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#18181B]" />
              到达终点
            </label>
            <input
              type="text"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              placeholder="输入或选择目的地"
              className="w-full px-3 py-2 rounded-xl bg-[#F7F8FA] text-[14px] font-medium text-[#18181B] placeholder:text-zinc-400 focus:outline-none focus:ring-1 focus:ring-[#18181B]/20"
            />
            <div className="flex flex-wrap gap-1.5 mt-2">
              {QUICK_DESTINATIONS.map((item) => {
                const active = to === item.value;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setTo(item.value)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-medium active:scale-[0.96] transition-all duration-150 cursor-pointer ${
                      active
                        ? 'bg-[#18181B] text-white'
                        : 'bg-zinc-100/90 text-zinc-600 hover:bg-zinc-200/70'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Card 2: Date & Time + Seats */}
        <div className="bg-white rounded-2xl p-4 border border-black/[0.04] shadow-[0_4px_20px_rgba(0,0,0,0.03)] space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="flex items-center gap-1.5 text-xs font-medium text-zinc-500">
                <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                出发日期与时间
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex bg-[#F7F8FA] p-1 rounded-xl shrink-0">
                {(['今天', '明天', '自定义'] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setDateChoice(opt)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 cursor-pointer ${
                      dateChoice === opt
                        ? 'bg-white text-[#18181B] shadow-xs'
                        : 'text-zinc-500'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>

              <div className="relative flex-1">
                <Clock className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full pl-8 pr-2.5 py-2 rounded-xl bg-[#F7F8FA] text-[14px] font-semibold text-[#18181B] tabular-nums focus:outline-none"
                />
              </div>
            </div>

            {dateChoice === '自定义' && (
              <input
                type="date"
                value={customDate}
                onChange={(e) => setCustomDate(e.target.value)}
                className="mt-2 w-full px-3 py-2 rounded-xl bg-[#F7F8FA] text-xs font-medium text-[#18181B] focus:outline-none"
              />
            )}
          </div>

          <div className="pt-3 border-t border-black/[0.04] space-y-3">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-xs font-medium text-zinc-500">
                <Users className="w-3.5 h-3.5 text-zinc-400" />
                拼车总人数（含自己）
              </span>
              <div className="flex items-center gap-1.5">
                {[2, 3, 4, 5, 6].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => handleTotalSeatsChange(num)}
                    className={`w-7 h-7 rounded-lg text-xs font-semibold tabular-nums active:scale-[0.95] transition-all cursor-pointer ${
                      totalSeats === num
                        ? 'bg-[#18181B] text-white'
                        : 'bg-[#F7F8FA] text-zinc-600'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-500">
                当前已有几人{' '}
                <span className="text-emerald-600 font-medium">
                  （还缺 {totalSeats - currentSeats} 人）
                </span>
              </span>
              <div className="flex items-center gap-1.5">
                {Array.from({ length: totalSeats - 1 }).map((_, idx) => {
                  const val = idx + 1;
                  return (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setCurrentSeats(val)}
                      className={`w-7 h-7 rounded-lg text-xs font-semibold tabular-nums active:scale-[0.95] transition-all cursor-pointer ${
                        currentSeats === val
                          ? 'bg-emerald-500 text-white'
                          : 'bg-[#F7F8FA] text-zinc-600'
                      }`}
                    >
                      {val}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Card 3: Price & Preference Tags */}
        <div className="bg-white rounded-2xl p-4 border border-black/[0.04] shadow-[0_4px_20px_rgba(0,0,0,0.03)] space-y-3.5">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="flex items-center gap-1.5 text-xs font-medium text-zinc-500">
                <Coins className="w-3.5 h-3.5 text-zinc-400" />
                预估人均分摊费用（元）
              </label>
            </div>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[15px] font-bold text-[#18181B]">
                ¥
              </span>
              <input
                type="number"
                min="1"
                max="300"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full pl-8 pr-12 py-2 rounded-xl bg-[#F7F8FA] text-[16px] font-bold text-[#18181B] tabular-nums focus:outline-none"
              />
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-zinc-400">
                /人
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {PRICE_PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => setPrice(p.price)}
                  className={`px-2.5 py-0.5 rounded-full text-[11px] transition-all cursor-pointer ${
                    price === p.price
                      ? 'bg-emerald-50 text-emerald-700 font-medium'
                      : 'bg-zinc-100 text-zinc-500'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-black/[0.04]">
            <label className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-zinc-400" />
              出行偏好标签（可多选）
            </label>
            <div className="flex flex-wrap gap-2">
              {PREFERENCE_OPTIONS.map(({ tag, activeClass }) => {
                const disabled = tag === '仅限女生' && currentUser.gender === 'male';
                const selected = selectedTags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    disabled={disabled}
                    onClick={() => toggleTag(tag)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-150 ${
                      disabled
                        ? 'bg-zinc-100 text-zinc-300 cursor-not-allowed'
                        : selected
                        ? `${activeClass} active:scale-[0.96] cursor-pointer`
                        : 'bg-[#F7F8FA] text-zinc-500 hover:bg-zinc-100 active:scale-[0.96] cursor-pointer'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Card 4: Contact WeChat & Note */}
        <div className="bg-white rounded-2xl p-4 border border-black/[0.04] shadow-[0_4px_20px_rgba(0,0,0,0.03)] space-y-3">
          <div>
            <label className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 mb-1.5">
              <MessageSquare className="w-3.5 h-3.5 text-zinc-400" />
              联系微信号（仅加入拼车的同学可见）
            </label>
            <input
              type="text"
              value={wechatId}
              onChange={(e) => setWechatId(e.target.value)}
              placeholder="输入你的微信号"
              className="w-full px-3 py-2 rounded-xl bg-[#F7F8FA] text-[14px] font-medium text-[#18181B] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-500 mb-1.5">
              备注信息（选填）
            </label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="如：北门保安亭集合 / 赶 15:45 快艇 / 有一个 24 寸箱子"
              className="w-full px-3 py-2 rounded-xl bg-[#F7F8FA] text-[13px] text-[#18181B] placeholder:text-zinc-400 focus:outline-none"
            />
          </div>
        </div>

        {errorMsg && (
          <p className="text-xs text-rose-600 text-center font-medium">{errorMsg}</p>
        )}

        <button
          type="submit"
          className="w-full py-3.5 rounded-2xl bg-[#18181B] hover:bg-zinc-800 text-white text-[15px] font-semibold shadow-[0_8px_24px_rgba(24,24,27,0.18)] active:scale-[0.98] transition-all duration-150 cursor-pointer"
        >
          立即发布行程
        </button>
      </form>
    </div>
  );
};
