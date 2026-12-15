import React from 'react';
import { X } from 'lucide-react';

interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  maxHeightClass?: string;
  children: React.ReactNode;
}

export const BottomSheet: React.FC<BottomSheetProps> = ({
  open,
  onClose,
  title,
  subtitle,
  maxHeightClass = 'max-h-[86%]',
  children,
}) => {
  if (!open) return null;

  return (
    <div className="absolute inset-0 z-40 flex flex-col justify-end">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/30 backdrop-blur-[2px] animate-backdrop-in"
      />

      {/* Sheet Panel */}
      <div
        className={`relative z-10 w-full ${maxHeightClass} flex flex-col bg-white rounded-t-[28px] pt-2.5 shadow-[0_-8px_36px_rgba(0,0,0,0.12)] animate-sheet-up`}
      >
        {/* Grabber Handle */}
        <div className="w-full flex justify-center mb-2.5 shrink-0 px-5">
          <div className="w-10 h-1.5 rounded-full bg-zinc-200/90" />
        </div>

        {(title || subtitle) && (
          <div className="flex items-start justify-between mb-3 px-5 shrink-0">
            <div>
              {title && (
                <h3 className="text-[17px] font-semibold text-[#18181B] tracking-tight">
                  {title}
                </h3>
              )}
              {subtitle && (
                <p className="text-xs text-zinc-500 mt-0.5">{subtitle}</p>
              )}
            </div>
            <button
              onClick={onClose}
              className="w-7 h-7 rounded-full bg-zinc-100 hover:bg-zinc-200/70 flex items-center justify-center text-zinc-500 active:scale-[0.95] transition-all duration-150 cursor-pointer shrink-0"
              aria-label="关闭"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <div className="px-5 pb-8 overflow-y-auto no-scrollbar flex-1">
          {children}
        </div>
      </div>
    </div>
  );
};
