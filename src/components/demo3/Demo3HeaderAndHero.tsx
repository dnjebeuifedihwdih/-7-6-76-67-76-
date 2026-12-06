import React, { useEffect, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  LayoutGrid,
  Menu,
  Phone,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { D3_IMAGES, D3_MEGA_MENU, D3_PRODUCTS } from '../../data/demo3Data';
import { Product, ProductCategoryId } from '../../types/store';
import { formatToman, toPersianDigits } from '../../utils/formatters';

interface Demo3HeaderAndHeroProps {
  cartCount: number;
  wishlistCount: number;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenAccount: () => void;
  onSelectCategory: (cat: ProductCategoryId | 'all') => void;
  onQuickViewProduct: (product: Product, shadeId: string) => void;
  onAddToCart: (productId: string, shadeId: string) => void;
  storiesSlot: React.ReactNode;
}

const HERO_SLIDES = [
  {
    id: 'slide-1',
    kicker: 'روتین بهاری آرکا بیوتی ۳',
    title: 'پوستتو برای درخشش بیدار کن',
    subtitle: 'پاکسازی ملایم و آبرسانی عمیق با سرم ۵ وزن هیالورونیک',
    cta: 'مشاهده و خرید',
    image: D3_IMAGES.bentoHero,
    productId: 'd3-aqua-serum',
  },
  {
    id: 'slide-2',
    kicker: 'کالکشن لب آینه‌ای',
    title: 'درخشش شیشه‌ای بدون چسبندگی',
    subtitle: 'روغن لب پپتایدی رز کوارتز با تغذیه هم‌زمان لب',
    cta: 'انتخاب رنگ',
    image: D3_IMAGES.heroGloss,
    productId: 'd3-mirror-lip-oil',
  },
  {
    id: 'slide-3',
    kicker: 'پکیج کامل مراقبت',
    title: 'روتین ۳ مرحله‌ای پوست شفاف',
    subtitle: 'ژل‌کرم سرامید، سرم هیالورونیک و میست گلاب کاشان',
    cta: 'مشاهده روتین',
    image: D3_IMAGES.pastelKit,
    productId: 'd3-hydra-gel-cream',
  },
];

export const Demo3HeaderAndHero: React.FC<Demo3HeaderAndHeroProps> = ({
  cartCount,
  wishlistCount,
  searchQuery,
  onSearchChange,
  onOpenCart,
  onOpenWishlist,
  onOpenAccount,
  onSelectCategory,
  onQuickViewProduct,
  storiesSlot,
}) => {
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroIdx, setHeroIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setHeroIdx((p) => (p + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, []);

  const currentHero = HERO_SLIDES[heroIdx];
  const heroProduct =
    D3_PRODUCTS.find((p) => p.id === currentHero.productId) || D3_PRODUCTS[0];
  const spfProduct =
    D3_PRODUCTS.find((p) => p.id === 'd3-aqua-spf-gel') || D3_PRODUCTS[1];
  const hairProduct =
    D3_PRODUCTS.find((p) => p.id === 'd3-silk-hair-elixir') || D3_PRODUCTS[2];

  const jumpTo = (id: string) => {
    setMegaOpen(false);
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* 1. Top Rich Magenta Announcement Bar matching Screenshot 3296 */}
      <div className="bg-gradient-to-l from-[#C41772] via-[#A31260] to-[#7D0D4A] text-white text-[11px] sm:text-xs font-medium py-2 px-4 text-center">
        <p className="truncate">
          اطلاعیه ارسال همه‌روزه با پست پیشتاز و پیک اختصاصی در تهران · کد مزیت: ARKA3
        </p>
      </div>

      {/* 2. Sticky Header with Subtle Refined Liquid Glass Sheen */}
      <header className="sticky top-10 z-40 d3-glass-nav">
        <div
          className="max-w-[1400px] mx-auto px-4 sm:px-6 relative"
          onMouseLeave={() => setMegaOpen(false)}
        >
          {/* Row 1: Pure Wordmark (No icon) + Search Bar + Account & Cart */}
          <div className="h-16 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="منو"
                className="lg:hidden w-9 h-9 rounded-xl bg-white/85 border border-rose-200/70 flex items-center justify-center text-[#1E141B] cursor-pointer"
              >
                <Menu className="w-4 h-4" />
              </button>
              <a
                href="#d3-top"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="d3-display text-lg sm:text-[25px] font-bold text-[#B8156B] whitespace-nowrap shrink-0"
              >
                آرکا بیوتی ۳
              </a>
            </div>

            {/* Wide Pill Search with Left Magenta Button matching 3296 */}
            <div className="hidden md:flex items-center flex-1 max-w-2xl rounded-xl bg-[#F4F2F5]/90 border border-rose-200/60 overflow-hidden h-10">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') jumpTo('d3-catalog');
                }}
                placeholder="جستجو بین سرم، روغن لب، ضدآفتاب، عطر..."
                className="flex-1 bg-transparent px-4 text-xs text-[#1E141B] placeholder:text-[#7D6875] outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="px-2 text-[#64505D] hover:text-[#1E141B] cursor-pointer"
                  aria-label="پاک کردن"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => jumpTo('d3-catalog')}
                aria-label="جستجو"
                className="w-11 h-full bg-[#B8156B] hover:bg-[#961057] text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>

            {/* Left Utilities: Wishlist + Account + Cart Pill */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={onOpenWishlist}
                aria-label="علاقه‌مندی‌ها"
                className="relative w-9 h-9 rounded-xl bg-white/80 border border-rose-200/70 flex items-center justify-center text-[#1E141B] hover:border-[#B8156B] transition-colors cursor-pointer"
              >
                <Heart className="w-4 h-4" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -left-1 w-4 h-4 rounded-full bg-[#B8156B] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                    {toPersianDigits(wishlistCount)}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={onOpenAccount}
                className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/80 border border-rose-200/70 hover:border-[#B8156B] text-right transition-colors cursor-pointer"
              >
                <User className="w-4 h-4 text-[#B8156B]" />
                <div className="leading-tight">
                  <span className="block text-[10px] text-[#64505D]">کاربری</span>
                  <span className="block text-xs font-semibold text-[#1E141B]">ورود / ثبت‌نام</span>
                </div>
              </button>

              <button
                type="button"
                onClick={onOpenCart}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/90 border border-rose-200 hover:border-[#B8156B] transition-colors cursor-pointer"
              >
                <div className="relative">
                  <ShoppingBag className="w-4 h-4 text-[#B8156B]" />
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-[#B8156B] text-white text-[9px] font-bold flex items-center justify-center tabular-nums">
                    {toPersianDigits(cartCount)}
                  </span>
                </div>
                <div className="hidden sm:block text-right leading-tight">
                  <span className="block text-[10px] text-[#64505D]">سبد خرید</span>
                  <span className="block text-xs font-bold text-[#1E141B] tabular-nums">
                    {cartCount > 0 ? `${toPersianDigits(cartCount)} کالا` : 'خالی است'}
                  </span>
                </div>
              </button>
            </div>
          </div>

          {/* Row 2: Secondary Category Nav + Hotline matching 3296 */}
          <div className="hidden lg:flex items-center justify-between gap-4 py-2 border-t border-rose-100/80 text-xs font-medium text-[#573B47]">
            <nav className="flex items-center gap-6" aria-label="منوی اصلی آرکا بیوتی ۳">
              <button
                type="button"
                onMouseEnter={() => setMegaOpen(true)}
                onClick={() => setMegaOpen((v) => !v)}
                className="flex items-center gap-1.5 font-bold text-[#1E141B] hover:text-[#B8156B] transition-colors cursor-pointer whitespace-nowrap"
              >
                <LayoutGrid className="w-4 h-4 text-[#B8156B]" />
                <span>دسته‌بندی‌ها</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-60" />
              </button>
              <button
                type="button"
                onClick={() => jumpTo('d3-daily-off')}
                className="hover:text-[#B8156B] transition-colors cursor-pointer whitespace-nowrap"
              >
                حراج روزانه
              </button>
              <button
                type="button"
                onClick={() => jumpTo('d3-brand-1')}
                className="hover:text-[#B8156B] transition-colors cursor-pointer whitespace-nowrap"
              >
                برندهای منتخب
              </button>
              <button
                type="button"
                onClick={() => jumpTo('d3-catalog')}
                className="hover:text-[#B8156B] transition-colors cursor-pointer whitespace-nowrap"
              >
                کل محصولات
              </button>
              <button
                type="button"
                onClick={() => jumpTo('d3-journal')}
                className="hover:text-[#B8156B] transition-colors cursor-pointer whitespace-nowrap"
              >
                مجله زیبایی
              </button>
              <button
                type="button"
                onClick={() => jumpTo('d3-footer')}
                className="hover:text-[#B8156B] transition-colors cursor-pointer whitespace-nowrap"
              >
                تماس با ما
              </button>
            </nav>

            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1E141B] tabular-nums">
              <span dir="ltr">۰۲۱-۲۲۶۵۴۹۱۰</span>
              <Phone className="w-3.5 h-3.5 text-[#B8156B]" />
            </div>
          </div>

          {/* Frosted Mega Menu */}
          {megaOpen && (
            <div className="hidden lg:block absolute top-full right-4 left-4 mt-1.5 z-50">
              <div className="d3-glass-overlay rounded-2xl p-6 grid grid-cols-5 gap-5">
                {D3_MEGA_MENU.map((col) => {
                  const promo =
                    D3_PRODUCTS.find((p) => p.id === col.promoProductId) || D3_PRODUCTS[0];
                  return (
                    <div key={col.id} className="space-y-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectCategory(col.id);
                          jumpTo('d3-catalog');
                        }}
                        className="text-right block w-full group cursor-pointer"
                      >
                        <p className="text-[11px] font-semibold text-[#B8156B]">
                          {col.featuredTitle}
                        </p>
                        <h3 className="text-sm font-bold text-[#1E141B] group-hover:text-[#B8156B] mt-0.5">
                          {col.label}
                        </h3>
                      </button>
                      <ul className="space-y-1 text-xs text-[#64505D]">
                        {col.subLinks.map((sub) => (
                          <li key={sub}>
                            <button
                              type="button"
                              onClick={() => {
                                onSelectCategory(col.id);
                                jumpTo('d3-catalog');
                              }}
                              className="hover:text-[#1E141B] cursor-pointer text-right"
                            >
                              {sub}
                            </button>
                          </li>
                        ))}
                      </ul>
                      <button
                        type="button"
                        onClick={() => {
                          setMegaOpen(false);
                          onQuickViewProduct(promo, promo.shades[0].id);
                        }}
                        className="w-full rounded-xl bg-white/90 border border-rose-200/70 p-2 flex items-center gap-2 text-right hover:border-[#B8156B] cursor-pointer"
                      >
                        <img
                          src={promo.image}
                          alt={promo.name}
                          className="w-10 h-10 rounded-lg object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-[11px] font-semibold text-[#1E141B] truncate">
                            {promo.name}
                          </p>
                          <p className="text-[10px] font-bold text-[#B8156B] tabular-nums">
                            {formatToman(promo.price)}
                          </p>
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

      </header>

      {/* Mobile Drawer (Outside backdrop-blur header so fixed inset-0 covers full viewport) */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex lg:hidden"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileMenuOpen(false);
          }}
        >
          <div className="w-80 max-w-[85vw] h-full bg-white p-5 flex flex-col justify-between shadow-2xl">
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <span className="d3-display text-xl font-bold text-[#B8156B]">آرکا بیوتی ۳</span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="بستن منو"
                  className="w-8 h-8 rounded-lg bg-rose-50 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center rounded-xl bg-[#F4F2F5] overflow-hidden h-10">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') jumpTo('d3-catalog');
                  }}
                  placeholder="جستجو..."
                  className="flex-1 bg-transparent px-3 text-xs outline-none"
                />
                <button
                  type="button"
                  onClick={() => jumpTo('d3-catalog')}
                  aria-label="جستجو"
                  className="w-10 h-full bg-[#B8156B] text-white flex items-center justify-center cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-1">
                {[
                  { label: 'حراج روزانه', id: 'd3-daily-off' },
                  { label: 'جدیدترین‌ها', id: 'd3-newest' },
                  { label: 'برندهای منتخب', id: 'd3-brand-1' },
                  { label: 'کل محصولات آرکا بیوتی ۳', id: 'd3-catalog' },
                  { label: 'مجله زیبایی', id: 'd3-journal' },
                ].map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => jumpTo(item.id)}
                    className="w-full text-right px-3.5 py-2.5 rounded-xl hover:bg-rose-50 text-xs font-semibold text-[#1E141B] flex items-center justify-between cursor-pointer"
                  >
                    <span>{item.label}</span>
                    <ChevronLeft className="w-4 h-4 text-[#64505D]" />
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAccount();
              }}
              className="w-full py-2.5 rounded-xl bg-[#B8156B] text-white text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
            >
              <User className="w-4 h-4" />
              <span>ورود / ثبت‌نام</span>
            </button>
          </div>
        </div>
      )}

      {/* 3. Top Unboxed Circular Stories */}
      {storiesSlot}

      {/* 4. Asymmetric 3296 Hero Section: 8-Col Main Slider + 4-Col Two Stacked Side Banners */}
      <section
        id="d3-top"
        aria-label="ویترین اصلی آرکا بیوتی ۳"
        className="max-w-[1400px] mx-auto px-4 sm:px-6 pt-3 pb-6"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Right 8-Col Wide Main Hero Slider matching 3296 */}
          <div className="lg:col-span-8 relative rounded-[26px] overflow-hidden min-h-[360px] sm:min-h-[430px] border border-white shadow-md bg-[#F6EFF7] flex flex-col justify-between">
            <img
              src={currentHero.image}
              alt={currentHero.title}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover transition-all duration-700"
            />
            <div
              className="absolute inset-0 bg-gradient-to-l from-white/90 via-white/55 to-transparent pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative z-10 p-6 sm:p-10 max-w-md my-auto space-y-4">
              <span className="inline-block d3-glass-overlay px-3 py-1 rounded-full text-[11px] font-bold text-[#B8156B]">
                {currentHero.kicker}
              </span>
              <h1
                className="d3-display text-2xl sm:text-4xl font-bold text-[#1E141B] leading-[1.28]"
                style={{ textWrap: 'balance' }}
              >
                {currentHero.title}
              </h1>
              <p className="text-xs sm:text-sm text-[#4C3844] leading-7">{currentHero.subtitle}</p>
              <div className="pt-1 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onQuickViewProduct(heroProduct, heroProduct.shades[0].id)}
                  className="px-6 py-2.5 rounded-xl bg-[#B8156B] hover:bg-[#961057] text-white text-xs sm:text-sm font-semibold transition-colors shadow-sm cursor-pointer"
                >
                  {currentHero.cta}
                </button>
              </div>
            </div>

            {/* Bottom Subtle Glass Slide Controls + Dots */}
            <div className="relative z-10 px-6 pb-4 flex items-center justify-between">
              <div className="d3-glass-overlay rounded-full px-3 py-1.5 flex items-center gap-1.5">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setHeroIdx(idx)}
                    aria-label={s.title}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === heroIdx ? 'w-6 bg-[#B8156B]' : 'w-2 bg-[#B8156B]/35'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setHeroIdx((p) => (p - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
                  aria-label="اسلاید قبلی"
                  className="w-8 h-8 rounded-full d3-glass-overlay flex items-center justify-center text-[#1E141B] cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setHeroIdx((p) => (p + 1) % HERO_SLIDES.length)}
                  aria-label="اسلاید بعدی"
                  className="w-8 h-8 rounded-full d3-glass-overlay flex items-center justify-center text-[#1E141B] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Left 4-Col Two Stacked Mini Promo Banners matching 3296 */}
          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {/* Side Banner 1: Cyan/Gold Sun Fluid */}
            <button
              type="button"
              onClick={() => onQuickViewProduct(spfProduct, spfProduct.shades[0].id)}
              className="group relative rounded-[24px] overflow-hidden bg-gradient-to-l from-[#E0F2FE] via-[#BAE6FD] to-[#7DD3FC] p-5 flex items-center justify-between gap-3 text-right min-h-[195px] border border-white shadow-sm hover:-translate-y-0.5 transition-transform cursor-pointer"
            >
              <div className="space-y-2 z-10 max-w-[60%]">
                <span className="text-[11px] font-bold text-[#0369A1]">حفاظت بدون رد سفیدی</span>
                <h2 className="d3-display text-lg font-bold text-[#0F172A] leading-snug">
                  ضدآفتاب سبک و بدون روغن
                </h2>
                <span className="inline-block d3-glass-overlay px-3.5 py-1.5 rounded-lg text-[11px] font-bold text-[#0F172A] group-hover:bg-white transition-colors">
                  مشاهده و خرید
                </span>
              </div>
              <img
                src={D3_IMAGES.sunscreenCream}
                alt={spfProduct.name}
                referrerPolicy="no-referrer"
                className="w-20 h-20 sm:w-28 sm:h-28 rounded-2xl object-cover border border-white shadow-md shrink-0 group-hover:scale-105 transition-transform duration-500"
              />
            </button>

            {/* Side Banner 2: Mint/Teal Botanical Silk */}
            <button
              type="button"
              onClick={() => onQuickViewProduct(hairProduct, hairProduct.shades[0].id)}
              className="group relative rounded-[24px] overflow-hidden bg-gradient-to-l from-[#D1FAE5] via-[#99F6E4] to-[#5EEAD4] p-5 flex items-center justify-between gap-3 text-right min-h-[195px] border border-white shadow-sm hover:-translate-y-0.5 transition-transform cursor-pointer"
            >
              <div className="space-y-2 z-10 max-w-[60%]">
                <span className="text-[11px] font-bold text-[#0F766E]">فرمولاسیون گیاهی</span>
                <h2 className="d3-display text-lg font-bold text-[#0F172A] leading-snug">
                  سرم درخشان‌کننده و ضدوز مو
                </h2>
                <span className="inline-block d3-glass-overlay px-3.5 py-1.5 rounded-lg text-[11px] font-bold text-[#0F172A] group-hover:bg-white transition-colors">
                  مشاهده و خرید
                </span>
              </div>
              <img
                src={D3_IMAGES.hairArgan}
                alt={hairProduct.name}
                referrerPolicy="no-referrer"
                className="w-20 h-20 sm:w-28 sm:h-28 rounded-2xl object-cover border border-white shadow-md shrink-0 group-hover:scale-105 transition-transform duration-500"
              />
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
