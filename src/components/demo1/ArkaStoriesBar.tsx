import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Pause,
  Play,
  ShoppingBag,
  X,
} from 'lucide-react';
import { CAMPAIGN_IMAGES, PRODUCTS } from '../../data/demo1Data';
import { Product } from '../../types/store';
import { formatToman } from '../../utils/formatters';

interface ArkaStory {
  id: string;
  title: string;
  kicker: string;
  ringFrom: string;
  ringTo: string;
  coverImage: string;
  slides: {
    id: string;
    image: string;
    kicker: string;
    headline: string;
    caption: string;
    productId: string;
    shadeId: string;
  }[];
}

const ARKA_STORIES: ArkaStory[] = [
  {
    id: 'arka-st-1',
    title: 'رژ مخملی ولور',
    kicker: 'پرفروش هفته',
    ringFrom: '#C81E3D',
    ringTo: '#F48FB1',
    coverImage: CAMPAIGN_IMAGES.heroLip,
    slides: [
      {
        id: 'a-s-1',
        image: CAMPAIGN_IMAGES.heroLip,
        kicker: 'کالکشن لب آرکا',
        headline: 'طیف عنابی مخملی با عصاره انار ساوه',
        caption: 'بافت سبک ۱۲ ساعته بدون ایجاد ترک روی لب؛ مناسب آرایش روزانه و مجلسی.',
        productId: 'p-velour-lipstick',
        shadeId: 'sh-anabi',
      },
      {
        id: 'a-s-1b',
        image: CAMPAIGN_IMAGES.lipOilGloss,
        kicker: 'درخشش شیشه‌ای',
        headline: 'لایه دوم درخشش با لیپ‌اویل انار',
        caption: 'با افزودن یک قطره روغن لب، جلوه‌ای شیشه‌ای و آبرسان ایجاد کنید.',
        productId: 'p-pomegranate-lip-oil',
        shadeId: 'sh-anar',
      },
    ],
  },
  {
    id: 'arka-st-2',
    title: 'اکسیر زعفران',
    kicker: 'روتین صبح',
    ringFrom: '#D97706',
    ringTo: '#C81E3D',
    coverImage: CAMPAIGN_IMAGES.heroSkin,
    slides: [
      {
        id: 'a-s-2',
        image: CAMPAIGN_IMAGES.heroSkin,
        kicker: 'مراقبت تخصصی پوست',
        headline: 'روشن‌سازی پوست با ۱۵٪ ویتامین C و زعفران',
        caption: 'جذب سریع بدون چربی اضافی زیر کرم‌پودر و ضدآفتاب.',
        productId: 'p-vitc-saffron-serum',
        shadeId: 'sh-amber',
      },
    ],
  },
  {
    id: 'arka-st-3',
    title: 'پالت شب کویر',
    kicker: 'چشم اسموکی',
    ringFrom: '#9F1239',
    ringTo: '#FB7185',
    coverImage: CAMPAIGN_IMAGES.heroEye,
    slides: [
      {
        id: 'a-s-3',
        image: CAMPAIGN_IMAGES.heroEye,
        kicker: 'ادیتوریال چشم',
        headline: '۶ رنگ هماهنگ برنز، شامپاین و دودی',
        caption: 'پیگمنت بالا با بافت ابریشمی و بدون ریزش زیر چشم.',
        productId: 'p-charcoal-eye-palette',
        shadeId: 'sh-desert',
      },
    ],
  },
  {
    id: 'arka-st-4',
    title: 'رژگونه رز',
    kicker: 'ترند ۱۴۰۵',
    ringFrom: '#E11D48',
    ringTo: '#FDA4AF',
    coverImage: CAMPAIGN_IMAGES.blushCompact,
    slides: [
      {
        id: 'a-s-4',
        image: CAMPAIGN_IMAGES.blushCompact,
        kicker: 'طراوت گونه',
        headline: 'طراوت گونه با بافت ذوب‌شونده مخملی',
        caption: 'محو آسان با انگشت یا براش؛ بدون جابه‌جایی کرم‌پودر زیرین.',
        productId: 'p-velvet-blush',
        shadeId: 'sh-roz-irani',
      },
    ],
  },
  {
    id: 'arka-st-5',
    title: 'ضدآفتاب نامرئی',
    kicker: 'حفاظت آفتاب',
    ringFrom: '#C81E3D',
    ringTo: '#F59E0B',
    coverImage: CAMPAIGN_IMAGES.sunscreenCream,
    slides: [
      {
        id: 'a-s-5',
        image: CAMPAIGN_IMAGES.sunscreenCream,
        kicker: 'محافظت روزانه',
        headline: 'فلوئید SPF50 کاملاً بی‌رنگ بدون رد سفیدی',
        caption: 'سبک مثل سرم آبرسان و ایمن برای پوست‌های مستعد جوش.',
        productId: 'p-sunscreen-fluid',
        shadeId: 'sh-invisible',
      },
    ],
  },
  {
    id: 'arka-st-6',
    title: 'عطر زعفران',
    kicker: 'کلکسیونی',
    ringFrom: '#881337',
    ringTo: '#F43F5E',
    coverImage: CAMPAIGN_IMAGES.perfumeFlacon,
    slides: [
      {
        id: 'a-s-6',
        image: CAMPAIGN_IMAGES.perfumeFlacon,
        kicker: 'عطر دست‌ساز',
        headline: 'نت گرم زعفران قائنات، رز کاشان و چوب عود',
        caption: 'پخش بو و ماندگاری بالا در شیشه ۱۰۰ میلی‌لیتری دست‌ساز.',
        productId: 'p-saffron-oud-perfume',
        shadeId: 'sh-100ml',
      },
    ],
  },
];

interface ArkaStoriesBarProps {
  onAddToCart: (productId: string, shadeId: string) => void;
  onQuickViewProduct: (product: Product, shadeId: string) => void;
}

export const ArkaStoriesBar: React.FC<ArkaStoriesBarProps> = ({
  onAddToCart,
  onQuickViewProduct,
}) => {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [seenIds, setSeenIds] = useState<string[]>([]);
  const [likedSlides, setLikedSlides] = useState<Record<string, boolean>>({});
  const touchStartXRef = useRef<number | null>(null);

  const openStory = useCallback((idx: number) => {
    const safeIdx = Math.max(0, Math.min(ARKA_STORIES.length - 1, idx));
    setActiveIdx(safeIdx);
    setSlideIdx(0);
    setPaused(false);
    const id = ARKA_STORIES[safeIdx].id;
    setSeenIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const activeStory = activeIdx !== null ? ARKA_STORIES[activeIdx] : null;
  const currentSlide = activeStory ? activeStory.slides[slideIdx] || activeStory.slides[0] : null;

  const goNext = useCallback(() => {
    if (activeIdx === null) return;
    const story = ARKA_STORIES[activeIdx];
    if (!story) return;
    if (slideIdx + 1 < story.slides.length) {
      setSlideIdx((prev) => prev + 1);
    } else if (activeIdx + 1 < ARKA_STORIES.length) {
      openStory(activeIdx + 1);
    } else {
      setActiveIdx(null);
    }
  }, [activeIdx, slideIdx, openStory]);

  const goPrev = useCallback(() => {
    if (activeIdx === null) return;
    if (slideIdx > 0) {
      setSlideIdx((prev) => prev - 1);
    } else if (activeIdx > 0) {
      const prevIdx = activeIdx - 1;
      const prevId = ARKA_STORIES[prevIdx].id;
      setActiveIdx(prevIdx);
      setSlideIdx(ARKA_STORIES[prevIdx].slides.length - 1);
      setPaused(false);
      setSeenIds((prev) => (prev.includes(prevId) ? prev : [...prev, prevId]));
    }
  }, [activeIdx, slideIdx]);

  useEffect(() => {
    if (activeIdx === null || paused) return;
    const timer = window.setTimeout(() => goNext(), 5200);
    return () => window.clearTimeout(timer);
  }, [activeIdx, slideIdx, paused, goNext]);

  useEffect(() => {
    if (activeIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIdx(null);
      } else if (e.key === 'ArrowLeft') {
        goNext();
      } else if (e.key === 'ArrowRight') {
        goPrev();
      } else if (e.key === ' ') {
        e.preventDefault();
        setPaused((p) => !p);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIdx, goNext, goPrev]);

  const linkedProduct = currentSlide
    ? PRODUCTS.find((p) => p.id === currentSlide.productId) || PRODUCTS[0]
    : null;

  const modalContent =
    activeStory && currentSlide && linkedProduct ? (
      <div
        className="fixed inset-0 z-[9999] bg-black/85 backdrop-blur-md flex items-center justify-center p-0 sm:p-6"
        role="dialog"
        aria-modal="true"
        aria-label={activeStory.title}
        onClick={(e) => {
          if (e.target === e.currentTarget) setActiveIdx(null);
        }}
      >
        <button
          type="button"
          onClick={goPrev}
          aria-label="استوری قبلی"
          className="hidden sm:flex w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 items-center justify-center ml-5 transition-colors cursor-pointer shrink-0"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <div
          className="relative w-full max-w-[420px] h-[100dvh] sm:h-[86dvh] sm:max-h-[750px] rounded-none sm:rounded-[32px] overflow-hidden bg-[#171614] border-0 sm:border sm:border-white/15 shadow-2xl flex flex-col justify-between"
          onTouchStart={(e) => {
            touchStartXRef.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartXRef.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
            const diff = endX - touchStartXRef.current;
            if (Math.abs(diff) > 48) {
              if (diff > 0) goNext();
              else goPrev();
            }
            touchStartXRef.current = null;
          }}
        >
          <img
            src={currentSlide.image}
            alt={currentSlide.headline}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-black/70"
            aria-hidden="true"
          />

          <div className="relative z-20 p-4 sm:p-5 space-y-3">
            <div className="flex gap-1.5" dir="rtl">
              {activeStory.slides.map((s, i) => {
                const isPast = i < slideIdx;
                const isCurrent = i === slideIdx;
                return (
                  <div
                    key={s.id}
                    className="h-[3px] flex-1 rounded-full bg-white/25 overflow-hidden"
                  >
                    {isPast && <div className="h-full w-full bg-[#C81E3D]" />}
                    {isCurrent && (
                      <div
                        key={`${activeStory.id}-${s.id}`}
                        className="h-full w-full bg-[#C81E3D] animate-story-fill"
                        style={{ animationPlayState: paused ? 'paused' : 'running' }}
                      />
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src={activeStory.coverImage}
                  alt={activeStory.title}
                  referrerPolicy="no-referrer"
                  className="w-9 h-9 rounded-full object-cover border border-[#C81E3D] shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white truncate">{activeStory.title}</p>
                  <p className="text-[11px] text-white/75 font-latin truncate" dir="ltr">
                    @arkabeauty1
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? 'پخش' : 'توقف'}
                  className="w-9 h-9 rounded-full bg-black/45 hover:bg-black/70 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIdx(null)}
                  aria-label="بستن"
                  className="w-9 h-9 rounded-full bg-black/45 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="relative z-10 flex-1 grid grid-cols-2 items-center">
            <button
              type="button"
              onClick={goPrev}
              aria-label="اسلاید قبلی"
              className="w-full h-full flex items-center justify-start pr-2 cursor-pointer"
            >
              <span className="sm:hidden w-8 h-8 rounded-full bg-black/25 backdrop-blur-xs flex items-center justify-center text-white/80">
                <ChevronRight className="w-4 h-4" />
              </span>
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="اسلاید بعدی"
              className="w-full h-full flex items-center justify-end pl-2 cursor-pointer"
            >
              <span className="sm:hidden w-8 h-8 rounded-full bg-black/25 backdrop-blur-xs flex items-center justify-center text-white/80">
                <ChevronLeft className="w-4 h-4" />
              </span>
            </button>
          </div>

          <div className="relative z-20 p-4 sm:p-5 space-y-3.5">
            <div className="space-y-1.5">
              <p className="text-[11px] font-medium text-[#FDA4AF]">{currentSlide.kicker}</p>
              <h3 className="text-base sm:text-lg font-semibold text-white leading-snug">
                {currentSlide.headline}
              </h3>
              <p className="text-xs text-neutral-200 leading-6 line-clamp-2">{currentSlide.caption}</p>
            </div>

            <div className="rounded-2xl bg-white/95 backdrop-blur-xl border border-white/40 p-2.5 sm:p-3 flex items-center justify-between gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setActiveIdx(null);
                  onQuickViewProduct(linkedProduct, currentSlide.shadeId);
                }}
                className="flex items-center gap-2.5 min-w-0 text-right cursor-pointer"
              >
                <img
                  src={linkedProduct.image}
                  alt={linkedProduct.name}
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl object-cover shrink-0 border border-black/5"
                />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#171614] truncate">
                    {linkedProduct.name}
                  </p>
                  <p className="text-xs font-bold text-[#C81E3D] tabular-nums mt-0.5">
                    {formatToman(linkedProduct.price)}
                  </p>
                </div>
              </button>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLikedSlides((prev) => ({
                      ...prev,
                      [currentSlide.id]: !prev[currentSlide.id],
                    }))
                  }
                  aria-label="پسندیدن استوری"
                  className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                    likedSlides[currentSlide.id]
                      ? 'bg-[#C81E3D] text-white border-[#C81E3D]'
                      : 'border-black/10 text-[#171614] hover:bg-black/5'
                  }`}
                >
                  <Heart
                    className="w-4 h-4"
                    fill={likedSlides[currentSlide.id] ? 'currentColor' : 'none'}
                  />
                </button>
                <button
                  type="button"
                  onClick={() => onAddToCart(linkedProduct.id, currentSlide.shadeId)}
                  className="px-3.5 py-2 rounded-full bg-[#C81E3D] hover:bg-[#A61530] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>افزودن</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label="استوری بعدی"
          className="hidden sm:flex w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 items-center justify-center mr-5 transition-colors cursor-pointer shrink-0"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
      </div>
    ) : null;

  return (
    <section
      aria-label="استوری‌های روز آرکا بیوتی ۱"
      className="max-w-[1440px] mx-auto px-4 sm:px-6 pt-5 pb-1"
    >
      {/* Transparent Unboxed Circular Instagram Stories Bar */}
      <div className="flex items-center gap-4 sm:gap-7 overflow-x-auto no-scrollbar py-1.5">
        {ARKA_STORIES.map((story, idx) => {
          const seen = seenIds.includes(story.id);
          return (
            <button
              key={story.id}
              type="button"
              onClick={() => openStory(idx)}
              className="group flex flex-col items-center gap-2 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C81E3D] rounded-2xl p-0.5"
            >
              <div
                className="w-[68px] h-[68px] sm:w-[80px] sm:h-[80px] rounded-full p-[2.5px] transition-transform duration-200 group-hover:scale-105"
                style={{
                  background: seen
                    ? 'rgba(23, 22, 20, 0.16)'
                    : `linear-gradient(135deg, ${story.ringFrom}, ${story.ringTo})`,
                }}
              >
                <div className="w-full h-full rounded-full bg-[#F7F6F3] p-[2.5px] overflow-hidden">
                  <img
                    src={story.coverImage}
                    alt={story.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
              </div>

              <span className="block text-[11px] sm:text-xs font-medium text-[#171614] whitespace-nowrap max-w-[84px] sm:max-w-[90px] truncate">
                {story.title}
              </span>
            </button>
          );
        })}
      </div>

      {modalContent && typeof document !== 'undefined' && createPortal(modalContent, document.body)}
    </section>
  );
};
