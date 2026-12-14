import React from 'react';
import { PreferenceTag } from '../types';

const TAG_STYLES: Record<PreferenceTag, string> = {
  仅限女生: 'bg-rose-50 text-rose-600',
  急拼: 'bg-amber-50 text-amber-600',
  大件行李: 'bg-sky-50 text-sky-600',
  可微调时间: 'bg-teal-50 text-teal-600',
  不介意抽烟: 'bg-violet-50 text-violet-600',
  AA制: 'bg-zinc-100 text-zinc-600',
};

export const TagBadge: React.FC<{ tag: PreferenceTag }> = ({ tag }) => {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium leading-tight ${
        TAG_STYLES[tag] || 'bg-zinc-100 text-zinc-600'
      }`}
    >
      {tag}
    </span>
  );
};
