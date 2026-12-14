import React, { useEffect, useState } from 'react';
import { RotateCcw, Smartphone, ExternalLink } from 'lucide-react';
import QRCode from 'qrcode';

export const PUBLIC_DEMO_URL = 'https://guoziheng0306-ui.github.io/xujc-carpool/';

interface PhoneFrameProps {
  children: React.ReactNode;
  onResetDemo?: () => void;
  qrUrl?: string;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  children,
  onResetDemo,
  qrUrl = PUBLIC_DEMO_URL,
}) => {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(qrUrl, {
      width: 320,
      margin: 1,
      color: {
        dark: '#18181B',
        light: '#FFFFFF',
      },
      errorCorrectionLevel: 'M',
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [qrUrl]);

  return (
    <div className="min-h-dvh w-full bg-[#F7F8FA] sm:bg-gradient-to-br sm:from-[#EEF2F6] sm:to-[#E2E8F0] flex flex-col md:flex-row items-center justify-center md:gap-8 sm:py-6 sm:px-4 relative overflow-hidden">
      {/* Subtle ambient background glow on desktop (>= 640px only) */}
      <div className="hidden sm:block pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[640px] h-[320px] rounded-full bg-white/50 blur-3xl" />

      {/* Center Stage Wrapper so iPhone stays dead-center on large screens (>= 1024px) */}
      <div className="relative w-full h-dvh sm:w-auto sm:h-auto flex items-center justify-center">
        {/* iPhone Hardware Chassis (Frame/bezel active ONLY on >= 640px) */}
        <div className="relative w-full h-dvh sm:w-[404px] sm:h-[852px] sm:max-h-[93dvh] sm:p-[11px] sm:rounded-[54px] sm:bg-[#1E1F22] sm:shadow-[0_32px_72px_-16px_rgba(15,23,42,0.24),0_12px_28px_-8px_rgba(15,23,42,0.12),inset_0_0_0_1.5px_rgba(255,255,255,0.14)] transition-all">
          {/* Side Hardware Buttons (Desktop >= 640px only) */}
          <div className="hidden sm:block absolute -left-[2.5px] top-[128px] w-[3px] h-[26px] bg-[#2C2D31] rounded-l-sm" />
          <div className="hidden sm:block absolute -left-[2.5px] top-[174px] w-[3px] h-[52px] bg-[#2C2D31] rounded-l-sm" />
          <div className="hidden sm:block absolute -left-[2.5px] top-[238px] w-[3px] h-[52px] bg-[#2C2D31] rounded-l-sm" />
          <div className="hidden sm:block absolute -right-[2.5px] top-[192px] w-[3px] h-[76px] bg-[#2C2D31] rounded-r-sm" />

          {/* Inner Screen (Full-bleed on < 640px real phones, rounded screen on >= 640px desktop) */}
          <div className="relative w-full h-full bg-[#F7F8FA] sm:rounded-[43px] overflow-hidden flex flex-col">
            {/* iOS Status Bar + Dynamic Island — HIDDEN on real mobile (< 640px) */}
            <div className="hidden sm:flex h-[46px] px-7 pt-2 items-center justify-between bg-white/80 backdrop-blur-xl select-none z-30 shrink-0">
              {/* Time */}
              <span className="text-[14px] font-semibold tracking-tight text-[#18181B] tabular-nums w-14">
                09:41
              </span>

              {/* Dynamic Island */}
              <div className="flex w-[112px] h-[30px] bg-[#09090B] rounded-full items-center justify-end px-2.5 shadow-inner">
                <div className="w-2.5 h-2.5 rounded-full bg-[#161826] ring-1 ring-white/10 relative">
                  <div className="absolute top-0.5 left-0.5 w-1 h-1 rounded-full bg-sky-400/30" />
                </div>
              </div>

              {/* Signal / Wi-Fi / Battery */}
              <div className="flex items-center justify-end gap-1.5 w-14 text-[#18181B]">
                {/* Cellular Signal */}
                <svg width="16" height="11" viewBox="0 0 16 11" fill="none" className="shrink-0">
                  <rect x="0.5" y="7" width="2.5" height="3.5" rx="0.8" fill="currentColor" />
                  <rect x="4.5" y="5" width="2.5" height="5.5" rx="0.8" fill="currentColor" />
                  <rect x="8.5" y="2.8" width="2.5" height="7.7" rx="0.8" fill="currentColor" />
                  <rect x="12.5" y="0.5" width="2.5" height="10" rx="0.8" fill="currentColor" />
                </svg>
                {/* Wi-Fi */}
                <svg width="15" height="11" viewBox="0 0 15 11" fill="none" className="shrink-0">
                  <path
                    d="M7.5 10.5C8.19036 10.5 8.75 9.94036 8.75 9.25C8.75 8.55964 8.19036 8 7.5 8C6.80964 8 6.25 8.55964 6.25 9.25C6.25 9.94036 6.80964 10.5 7.5 10.5Z"
                    fill="currentColor"
                  />
                  <path
                    d="M4.4 6.7C5.25 5.9 6.32 5.45 7.5 5.45C8.68 5.45 9.75 5.9 10.6 6.7"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M1.9 4.2C3.42 2.75 5.37 1.95 7.5 1.95C9.63 1.95 11.58 2.75 13.1 4.2"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </svg>
                {/* Battery */}
                <div className="flex items-center">
                  <div className="w-[21px] h-[11px] rounded-[3.5px] border border-[#18181B]/35 p-[1.5px] flex items-center">
                    <div className="w-full h-full bg-[#18181B] rounded-[1.8px]" />
                  </div>
                  <div className="w-[1.5px] h-[4px] bg-[#18181B]/40 rounded-r-full ml-[0.5px]" />
                </div>
              </div>
            </div>

            {/* Main App Viewport */}
            <div className="relative flex-1 overflow-hidden flex flex-col">
              {children}
            </div>

            {/* Bottom Home Indicator — HIDDEN on real mobile (< 640px) */}
            <div className="hidden sm:flex pointer-events-none absolute bottom-1.5 left-0 right-0 justify-center z-50">
              <div className="w-[128px] h-[4.5px] rounded-full bg-[#18181B]/20" />
            </div>
          </div>
        </div>

        {/* Desktop Right-Side Companion QR Card (Visible on >= 768px for classroom projection) */}
        <aside className="hidden md:flex lg:absolute lg:left-[calc(100%+32px)] lg:top-1/2 lg:-translate-y-1/2 w-[196px] shrink-0 flex-col items-center bg-white/85 backdrop-blur-xl rounded-3xl p-4 border border-black/[0.05] shadow-[0_12px_36px_rgba(15,23,42,0.06)] select-none">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold mb-3">
            <Smartphone className="w-3.5 h-3.5 text-[#10B981]" />
            <span>手机扫码体验</span>
          </div>

          <div className="w-[148px] h-[148px] rounded-2xl bg-white p-2.5 border border-black/[0.04] shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex items-center justify-center">
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt="嘉庚拼车手机扫码体验二维码"
                className="w-full h-full object-contain rounded-lg"
              />
            ) : (
              <div className="w-full h-full rounded-lg bg-zinc-100 animate-pulse" />
            )}
          </div>

          <div className="mt-3 text-center">
            <div className="text-[13px] font-bold text-[#18181B] tracking-tight">
              嘉庚拼车 H5 原型
            </div>
            <p className="text-[11px] text-zinc-400 mt-0.5 leading-relaxed">
              微信 / 手机浏览器扫一扫
              <br />
              全屏原生交互体验
            </p>
          </div>

          <a
            href={qrUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-zinc-400 hover:text-[#18181B] transition-colors"
          >
            <span>线上直达链接</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </aside>
      </div>

      {/* Discrete Desktop Presentation Reset Button (Hidden on < 640px) */}
      {onResetDemo && (
        <button
          onClick={onResetDemo}
          title="恢复预置的 8 条演示拼车数据"
          className="hidden sm:inline-flex items-center gap-1.5 fixed bottom-5 right-5 px-3 py-1.5 rounded-full bg-white/75 hover:bg-white backdrop-blur-md text-xs font-medium text-slate-500 hover:text-[#18181B] border border-black/[0.05] shadow-sm active:scale-[0.98] transition-all duration-150 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          重置演示数据
        </button>
      )}
    </div>
  );
};
