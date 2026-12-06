import React from 'react';
import { Download } from 'lucide-react';

export type DemoId = 1 | 2 | 3;

interface DemoSwitcherProps {
  activeDemo: DemoId;
  onSelectDemo: (id: DemoId) => void;
  onOpenWpModal?: () => void;
}

const DEMO_TABS: { id: DemoId; label: string; subtitle: string }[] = [
  { id: 1, label: 'آرکا بیوتی ۱', subtitle: 'فروشگاه کامل مدرن' },
  { id: 2, label: 'آرکا بیوتی ۲', subtitle: 'مدرن صورتی' },
  { id: 3, label: 'آرکا بیوتی ۳', subtitle: 'لیکوید گلس' },
];

export const DemoSwitcher: React.FC<DemoSwitcherProps> = ({
  activeDemo,
  onSelectDemo,
  onOpenWpModal,
}) => {
  return (
    <div
      className="sticky top-0 z-50 w-full bg-[#171614]/95 backdrop-blur-md text-white border-b border-white/10"
      role="region"
      aria-label="تغییر نسخه نمایشی فروشگاه"
    >
      <div className="max-w-[1440px] mx-auto px-2 sm:px-6 h-10 flex items-center justify-between gap-2 sm:gap-4">
        <div className="hidden lg:flex items-center gap-2 text-[11px] text-neutral-400 whitespace-nowrap shrink-0">
          <span>نمایشگاه سه‌گانه فروشگاه آرایشی</span>
          <span aria-hidden="true">·</span>
          <span className="text-neutral-200 font-semibold">آرکا بیوتی</span>
        </div>

        <div
          className="flex items-center gap-1 sm:gap-1.5 mx-auto lg:mx-0 overflow-x-auto no-scrollbar max-w-full py-1"
          role="tablist"
          aria-label="انتخاب نسخه آرکا بیوتی"
        >
          {DEMO_TABS.map((tab) => {
            const isActive = activeDemo === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectDemo(tab.id)}
                className={`px-2.5 sm:px-3.5 py-1 rounded-full text-[11px] sm:text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-[#C81E3D] text-white'
                    : 'text-neutral-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <span>{tab.label}</span>
                <span className="hidden md:inline text-[11px] opacity-85">— {tab.subtitle}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 whitespace-nowrap shrink-0">
          {onOpenWpModal && (
            <button
              type="button"
              onClick={onOpenWpModal}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-white text-[#171614] hover:bg-pink-100 text-[11px] font-bold transition-colors cursor-pointer"
            >
              <Download className="w-3 h-3" />
              <span>دانلود قالب وردپرس</span>
              <span className="hidden sm:inline opacity-75">+ برگه‌ها</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export const ComingSoonDemo: React.FC<{
  demoNumber: 2 | 3;
  onBackToDemo1: () => void;
}> = ({ demoNumber, onBackToDemo1 }) => {
  const title =
    demoNumber === 2 ? 'آرکا بیوتی ۲' : 'آرکا بیوتی ۳';
  return (
    <div className="min-h-[calc(100vh-2.5rem)] bg-[#F7F6F3] flex items-center justify-center px-6 py-20">
      <div className="max-w-lg w-full bg-white rounded-3xl border border-black/8 p-8 sm:p-10 text-center shadow-sm">
        <p className="text-xs font-semibold text-[#C81E3D] mb-3">{title}</p>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#171614] mb-4">
          در حال آماده‌سازی
        </h1>
        <button
          type="button"
          onClick={onBackToDemo1}
          className="px-6 py-3 rounded-full bg-[#171614] text-white text-sm font-semibold hover:bg-[#C81E3D] transition-colors cursor-pointer"
        >
          بازگشت به آرکا بیوتی ۱
        </button>
      </div>
    </div>
  );
};
