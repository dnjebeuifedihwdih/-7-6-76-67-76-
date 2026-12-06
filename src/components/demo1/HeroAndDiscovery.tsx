import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  CreditCard,
  RotateCcw,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { CAMPAIGN_IMAGES, CATEGORIES, PRODUCTS } from '../../data/demo1Data';
import { Product, ProductCategoryId } from '../../types/store';
import { formatToman, toPersianDigits } from '../../utils/formatters';

interface HeroAndDiscoveryProps {
  onSelectCategory: (category: ProductCategoryId) => void;
  onQuickViewProduct: (product: Product, shadeId: string) => void;
  onScrollToSection: (id: string) => void;
}

const HERO_SLIDES = [
  {
    id: 'slide-1',
    kicker: 'کالکشن پاییز و زمستان ۱۴۰۵ · سری ولور',
    title: 'رنگ‌های مخملی لب با عصاره انار ساوه',
    subtitle:
      'فرمولاسیون سبک و ۱۲ ساعته بدون خشک کردن لب؛ در چهار طیف عنابی، رز ساحلی، نود گندمی و مرجانی.',
    ctaPrimary: 'خرید رژلب‌های ولور',
    ctaSecondary: 'مشاهده بافت‌ها',
    image: CAMPAIGN_IMAGES.heroLip,
    targetSection: 'texture-studio',
    featuredProductId: 'p-velour-lipstick',
  },
  {
    id: 'slide-2',
    kicker: 'مراقبت علمی پوست · نیلوفر لاب',
    title: 'شفافیت صبحگاهی با زعفران و ویتامین C',
    subtitle:
      'ترکیب ۱۵ درصد ویتامین C پایدار با عصاره زعفران قائنات و گلاب کاشان برای محو کردن لک و کدری پوست.',
    ctaPrimary: 'مشاهده سرم روشن‌کننده',
    ctaSecondary: 'خرید بر اساس نیاز پوست',
    image: CAMPAIGN_IMAGES.heroSkin,
    targetSection: 'concerns',
    featuredProductId: 'p-vitc-saffron-serum',
  },
  {
    id: 'slide-3',
    kicker: 'میکاپ تخصصی چشم · مهتاب',
    title: 'پالت ۶ رنگ شب‌های کویر با پیگمنت ابریشمی',
    subtitle:
      'هارمونی رنگ‌های دودی، برنز گرم و شامپاینی؛ ایده‌آل برای آرایش اسموکی روزانه و مهمانی بدون ریزش.',
    ctaPrimary: 'بررسی پالت‌های چشم',
    ctaSecondary: 'مشاهده ست عروس',
    image: CAMPAIGN_IMAGES.heroEye,
    targetSection: 'bundles',
    featuredProductId: 'p-charcoal-eye-palette',
  },
];

export const HeroAndDiscovery: React.FC<HeroAndDiscoveryProps> = ({
  onSelectCategory,
  onQuickViewProduct,
  onScrollToSection,
}) => {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, []);

  const currentSlide = HERO_SLIDES[slideIdx];
  const featuredProduct =
    PRODUCTS.find((p) => p.id === currentSlide.featuredProductId) || PRODUCTS[0];

  return (
    <section id="top" className="bg-[#F7F6F3] pt-5 pb-10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 space-y-6">
        {/* 4. Ultra-Modern Bento Hero Slider + Real Photo Promo Tiles */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Main Hero Carousel (8 cols) */}
          <div className="lg:col-span-8 relative min-h-[420px] sm:min-h-[490px] lg:min-h-[540px] rounded-3xl bg-[#171614] overflow-hidden shadow-sm">
            <img
              src={currentSlide.image}
              alt={currentSlide.title}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
            />
            <div
              className="absolute inset-0 bg-gradient-to-l from-black/82 via-black/45 to-black/15"
              aria-hidden="true"
            />

            <div className="relative z-10 h-full p-6 sm:p-10 lg:p-12 flex flex-col justify-between">
              <div className="max-w-xl">
                <p className="text-xs sm:text-sm font-medium text-[#F4C4CC] mb-3">
                  {currentSlide.kicker}
                </p>
                <h1 className="text-2xl sm:text-4xl lg:text-[44px] font-black text-white leading-[1.18] mb-4 [text-wrap:balance]">
                  {currentSlide.title}
                </h1>
                <p className="text-sm sm:text-base text-neutral-200 leading-7 mb-7 max-w-lg">
                  {currentSlide.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onQuickViewProduct(featuredProduct, featuredProduct.shades[0].id)
                    }
                    className="px-6 py-3 rounded-full bg-[#C81E3D] hover:bg-[#A61530] text-white text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {currentSlide.ctaPrimary}
                  </button>
                  <button
                    type="button"
                    onClick={() => onScrollToSection(currentSlide.targetSection)}
                    className="px-5 py-3 rounded-full bg-white/14 hover:bg-white/24 backdrop-blur-md border border-white/25 text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {currentSlide.ctaSecondary}
                  </button>
                </div>
              </div>

              {/* Bottom Controls + Floating Frosted Product Tag */}
              <div className="flex items-center justify-between gap-4 pt-6">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                    }
                    aria-label="اسلاید قبلی"
                    className="w-10 h-10 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#171614] backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
                    aria-label="اسلاید بعدی"
                    className="w-10 h-10 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#171614] backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <div className="flex items-center gap-1.5 mr-2">
                    {HERO_SLIDES.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSlideIdx(idx)}
                        aria-label={`رفتن به اسلاید ${toPersianDigits(idx + 1)}`}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          idx === slideIdx ? 'w-8 bg-white' : 'w-3 bg-white/40 hover:bg-white/75'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onQuickViewProduct(featuredProduct, featuredProduct.shades[0].id)
                  }
                  className="hidden sm:flex items-center gap-3 rounded-2xl bg-black/50 hover:bg-black/65 backdrop-blur-md px-4 py-2.5 border border-white/15 text-white transition-colors cursor-pointer"
                >
                  <div className="text-right">
                    <p className="text-[11px] text-neutral-300">{featuredProduct.brand}</p>
                    <p className="text-xs font-bold">{featuredProduct.name}</p>
                  </div>
                  <span className="text-sm font-extrabold text-[#F4C4CC] tabular-nums whitespace-nowrap">
                    {formatToman(featuredProduct.price)}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Real Photo Bento Promo Tiles (4 cols) */}
          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {/* Tile 1: Editorial Texture Feature */}
            <div className="relative rounded-3xl overflow-hidden bg-white border border-black/6 p-5 flex items-center justify-between gap-4 group">
              <div className="z-10 flex flex-col justify-between h-full">
                <div>
                  <span className="text-[11px] font-semibold text-[#C81E3D]">
                    ترند شماره یک ۱۴۰۵
                  </span>
                  <h2 className="text-lg font-extrabold text-[#171614] mt-1 mb-2 leading-snug">
                    روغن لب انار و رژگونه کرمی
                  </h2>
                  <p className="text-xs text-[#66635D] leading-6 mb-4">
                    درخشش آینه‌ای غیرچسبنده و بافت مخملی ذوب‌شونده روی پوست.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onScrollToSection('texture-studio')}
                  className="self-start px-4 py-2 rounded-full bg-[#171614] hover:bg-[#C81E3D] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  مشاهده استودیو بافت
                </button>
              </div>
              <div className="w-32 h-36 rounded-2xl shrink-0 overflow-hidden bg-[#EFECE6]">
                <img
                  src={CAMPAIGN_IMAGES.lipOilGloss}
                  alt="روغن لب درخشان انار آرکا"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Tile 2 & 3: Photo-backed split */}
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => onScrollToSection('bundles')}
                className="relative rounded-3xl overflow-hidden min-h-[190px] text-right p-5 flex flex-col justify-between group cursor-pointer bg-[#171614]"
              >
                <img
                  src={CAMPAIGN_IMAGES.blushCompact}
                  alt="ست‌های هدیه آرکا"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover opacity-65 group-hover:scale-105 transition-transform duration-500"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20"
                  aria-hidden="true"
                />
                <div className="relative z-10">
                  <span className="text-[11px] font-bold text-[#F4C4CC]">تا ۲۰٪ تخفیف</span>
                  <h3 className="text-base font-extrabold text-white mt-1 leading-snug">
                    پکیج‌های هدیه و ست عروس
                  </h3>
                </div>
                <span className="relative z-10 text-xs font-semibold text-white inline-flex items-center gap-1 mt-4">
                  <span>مشاهده ست‌ها</span>
                  <ChevronLeft className="w-3.5 h-3.5" />
                </span>
              </button>

              <button
                type="button"
                onClick={() => onScrollToSection('ingredients-story')}
                className="relative rounded-3xl overflow-hidden min-h-[190px] text-right p-5 flex flex-col justify-between group cursor-pointer bg-[#171614]"
              >
                <img
                  src={CAMPAIGN_IMAGES.botanicals}
                  alt="زعفران و گلاب در محصولات آرکا"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-500"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20"
                  aria-hidden="true"
                />
                <div className="relative z-10">
                  <span className="text-[11px] font-medium text-[#E6C7AA]">گیاهان دارویی ایران</span>
                  <h3 className="text-base font-extrabold text-white mt-1 leading-snug">
                    زعفران، گلاب و انار
                  </h3>
                </div>
                <span className="relative z-10 text-xs font-semibold text-[#E6C7AA] inline-flex items-center gap-1 mt-4">
                  <span>داستان ترکیبات</span>
                  <ChevronLeft className="w-3.5 h-3.5" />
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* 5. Trust Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-white rounded-2xl border border-black/6 p-4 sm:px-6">
          {[
            {
              icon: <Truck className="w-5 h-5 text-[#C81E3D]" />,
              title: 'ارسال سریع به سراسر ایران',
              sub: 'رایگان برای سبد بالای ۲٬۵۰۰٬۰۰۰ تومان',
            },
            {
              icon: <ShieldCheck className="w-5 h-5 text-[#C81E3D]" />,
              title: 'ضمانت ۱۰۰٪ اصالت کالا',
              sub: 'هولوگرام معتبر و تاریخ انقضای طولانی',
            },
            {
              icon: <RotateCcw className="w-5 h-5 text-[#C81E3D]" />,
              title: '۷ روز ضمانت بازگشت',
              sub: 'تعویض رایگان در صورت باز نشدن پلمپ',
            },
            {
              icon: <CreditCard className="w-5 h-5 text-[#C81E3D]" />,
              title: 'پرداخت در محل و درگاه امن',
              sub: 'شاپرک یا کارت‌خوان هنگام تحویل',
            },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-3 py-1">
              <div className="w-10 h-10 rounded-full bg-[#F7F6F3] flex items-center justify-center shrink-0">
                {item.icon}
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-bold text-[#171614] truncate">{item.title}</p>
                <p className="text-[11px] text-[#66635D] truncate">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* 6. Real Photo 7-Category Discovery Row */}
        <div className="pt-2">
          <div className="flex items-end justify-between gap-4 mb-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-[#171614]">
                خرید بر اساس دسته‌بندی
              </h2>
              <p className="text-xs sm:text-sm text-[#66635D] mt-1">
                کالکشن‌های تخصصی آرایش، مراقبت پوست، مو و عطرسازی آرکا
              </p>
            </div>
            <button
              type="button"
              onClick={() => onScrollToSection('catalog-grid')}
              className="text-xs font-bold text-[#C81E3D] hover:underline whitespace-nowrap cursor-pointer"
            >
              مشاهده همه محصولات
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  onSelectCategory(cat.id);
                  onScrollToSection('catalog-grid');
                }}
                className="group bg-white rounded-2xl border border-black/6 hover:border-[#171614]/30 overflow-hidden text-right transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFECE6]">
                  <img
                    src={cat.image}
                    alt={cat.label}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                    loading="lazy"
                  />
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-white/90 backdrop-blur-sm text-[10px] font-bold text-[#171614] tabular-nums">
                    {toPersianDigits(cat.count)}
                  </span>
                </div>
                <div className="p-3">
                  <h3 className="text-sm font-extrabold text-[#171614] group-hover:text-[#C81E3D] transition-colors">
                    {cat.label}
                  </h3>
                  <p className="text-[11px] text-[#66635D] line-clamp-1 mt-0.5">
                    {cat.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
