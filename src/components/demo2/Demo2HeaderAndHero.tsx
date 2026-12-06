import React, { useMemo, useRef, useState } from 'react';
import {
  Award,
  BadgePercent,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Copy,
  CreditCard,
  Flame,
  Gift,
  Heart,
  HelpCircle,
  LayoutGrid,
  Menu,
  Moon,
  Search,
  ShoppingBag,
  Sun,
  User,
  X,
} from 'lucide-react';
import { D2_CATEGORIES, D2_MEGA_MENU, D2_PRODUCTS } from '../../data/demo2Data';
import { Product, ProductCategoryId } from '../../types/store';
import { formatToman, toPersianDigits } from '../../utils/formatters';

interface Demo2HeaderAndHeroProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  cartCount: number;
  wishlistCount: number;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenAccount: () => void;
  onOpenFirstStory: () => void;
  onSelectCategory: (cat: ProductCategoryId | 'all') => void;
  onQuickViewProduct: (product: Product, shadeId: string) => void;
  onAddToCart: (productId: string, shadeId: string) => void;
  onShowToast: (msg: string) => void;
  storiesSlot: React.ReactNode;
}

export const Demo2HeaderAndHero: React.FC<Demo2HeaderAndHeroProps> = ({
  theme,
  onToggleTheme,
  cartCount,
  wishlistCount,
  searchQuery,
  onSearchChange,
  onOpenCart,
  onOpenWishlist,
  onOpenAccount,
  onOpenFirstStory,
  onSelectCategory,
  onQuickViewProduct,
  onAddToCart,
  onShowToast,
  storiesSlot,
}) => {
  const [activeMegaKey, setActiveMegaKey] = useState<string | null>(null);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [showTopAlert, setShowTopAlert] = useState(true);
  const megaTimer = useRef<number | null>(null);
  const offScrollRef = useRef<HTMLDivElement | null>(null);

  const activeMega = activeMegaKey ? D2_MEGA_MENU[activeMegaKey] : null;
  const megaProduct = activeMega
    ? D2_PRODUCTS.find((p) => p.id === activeMega.featuredProductId) || D2_PRODUCTS[0]
    : null;

  const specialOffProducts = useMemo(() => D2_PRODUCTS.slice(0, 7), []);

  const scrollSpecialOff = (dir: 'prev' | 'next') => {
    if (!offScrollRef.current) return;
    offScrollRef.current.scrollBy({
      left: dir === 'next' ? -300 : 300,
      behavior: 'smooth',
    });
  };

  const handleCopyCoupon = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText('GIFT300').catch(() => {});
    }
    onShowToast('کد تخفیف GIFT300 کپی شد: ۳۰۰٬۰۰۰ تومان تخفیف + ارسال رایگان!');
  };

  const quickNavIcons = [
    {
      label: 'پرفروش‌ترین‌ها',
      icon: <Flame className="w-5 h-5" />,
      bg: 'bg-[#FFF1F5] text-[#E11D6C] border-[#FBCFE8]',
      targetId: 'd2-bestsellers',
    },
    {
      label: 'برندها',
      icon: <Award className="w-5 h-5" />,
      bg: 'bg-[#F5F3FF] text-[#7C3AED] border-[#DDD6FE]',
      targetId: 'd2-brands',
    },
    {
      label: 'تخفیف ویژه',
      icon: <BadgePercent className="w-5 h-5" />,
      bg: 'bg-[#FFF7ED] text-[#EA580C] border-[#FED7AA]',
      targetId: 'd2-special-off',
    },
    {
      label: 'پرداخت قسطی',
      icon: <CreditCard className="w-5 h-5" />,
      bg: 'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0]',
      targetId: 'd2-collection',
    },
    {
      label: 'مجله زیبایی',
      icon: <BookOpen className="w-5 h-5" />,
      bg: 'bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]',
      targetId: 'd2-editorial',
    },
    {
      label: 'سوالی دارید؟',
      icon: <HelpCircle className="w-5 h-5" />,
      bg: 'bg-[#FFF1F2] text-[#E11D48] border-[#FECDD3]',
      targetId: 'd2-faq',
    },
  ];

  return (
    <div id="d2-top">
      {/* 1. Deep Plum Top Support Bar matching Screenshot 7204 */}
      {showTopAlert && (
        <div className="bg-[var(--d2-plum)] text-white text-[11px] sm:text-xs py-2 pl-9 pr-4 sm:px-4 relative">
          <div className="max-w-[1400px] mx-auto flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5 text-center">
            <span>برای دریافت پشتیبانی و پیگیری خرید با شماره</span>
            <span
              className="px-2.5 py-0.5 rounded-full bg-white text-[#4D0A35] font-bold tabular-nums"
              dir="ltr"
            >
              ۹۰۰۰۰۵۰۲
            </span>
            <span>تماس بگیرید</span>
          </div>
          <button
            type="button"
            onClick={() => setShowTopAlert(false)}
            aria-label="بستن نوار بالا"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-white/75 hover:text-white cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* 2. Floating Rounded Header («هدر گرد») */}
      <div className="sticky top-10 z-40 px-4 sm:px-6 pt-3">
        <header
          className="max-w-[1400px] mx-auto rounded-[28px] d2-glass-surface px-4 sm:px-6 py-3 space-y-2.5 relative"
          onMouseLeave={() => {
            megaTimer.current = window.setTimeout(() => setActiveMegaKey(null), 160);
          }}
        >
          {/* Row 1: Wordmark + Rounded Search Bar + Actions */}
          <div className="flex items-center justify-between gap-3 sm:gap-5">
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setMobileDrawerOpen((v) => !v)}
                aria-label="منو"
                className="lg:hidden w-9 h-9 rounded-full border border-[var(--d2-border-strong)] flex items-center justify-center text-[var(--d2-ink)] cursor-pointer"
              >
                {mobileDrawerOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
              <a
                href="#d2-top"
                className="d2-display text-lg sm:text-[24px] font-bold tracking-tight text-[var(--d2-accent)] whitespace-nowrap shrink-0"
              >
                آرکا بیوتی ۲
              </a>
            </div>

            {/* Wide Pill Search Input matching 7204 */}
            <div className="hidden md:flex items-center flex-1 max-w-xl rounded-full bg-[var(--d2-surface-2)] border border-[var(--d2-border)] px-4 h-10 gap-2.5 focus-within:border-[var(--d2-accent)] transition-colors">
              <Search className="w-4 h-4 text-[var(--d2-ink-muted)] shrink-0" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    document.getElementById('d2-collection')?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                placeholder="جستجو بین سرم، رژلب مخملی، ضدآفتاب، شوینده..."
                className="w-full bg-transparent text-xs text-[var(--d2-ink)] placeholder:text-[var(--d2-ink-muted)] outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="text-[var(--d2-ink-muted)] hover:text-[var(--d2-ink)] cursor-pointer"
                  aria-label="پاک کردن جستجو"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Right-left action buttons */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === 'dark' ? 'حالت روشن' : 'حالت تیره'}
                className="w-9 h-9 rounded-full border border-[var(--d2-border)] hover:border-[var(--d2-accent)] text-[var(--d2-ink)] flex items-center justify-center transition-colors cursor-pointer"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={onOpenWishlist}
                aria-label="علاقه‌مندی‌ها"
                className="relative w-9 h-9 rounded-full border border-[var(--d2-border)] hover:border-[var(--d2-accent)] text-[var(--d2-ink)] flex items-center justify-center transition-colors cursor-pointer"
              >
                <Heart className="w-4 h-4" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -left-1 w-4 h-4 rounded-full bg-[var(--d2-accent)] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                    {toPersianDigits(wishlistCount)}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={onOpenAccount}
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--d2-accent)] hover:bg-[var(--d2-accent-hover)] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <User className="w-3.5 h-3.5" />
                <span>ورود | ثبت‌نام</span>
              </button>

              <button
                type="button"
                onClick={onOpenCart}
                aria-label="سبد خرید"
                className="relative px-3.5 py-2 rounded-full bg-[var(--d2-surface-2)] hover:border-[var(--d2-accent)] border border-[var(--d2-border)] text-[var(--d2-ink)] text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 text-[var(--d2-accent)]" />
                <span className="hidden sm:inline">سبد</span>
                <span className="px-1.5 py-0.5 rounded-full bg-[var(--d2-accent)] text-white text-[10px] font-bold tabular-nums">
                  {toPersianDigits(cartCount)}
                </span>
              </button>
            </div>
          </div>

          {/* Row 2: Category Pill + Quick Horizontal Links matching 7204 */}
          <div className="hidden lg:flex items-center justify-between gap-4 pt-2 border-t border-[var(--d2-border)]">
            <div className="flex items-center gap-5 text-xs font-medium text-[var(--d2-ink-sub)]">
              <button
                type="button"
                onMouseEnter={() => {
                  if (megaTimer.current) window.clearTimeout(megaTimer.current);
                  setActiveMegaKey('makeup');
                }}
                onClick={() => {
                  onSelectCategory('all');
                  document.getElementById('d2-collection')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-4 py-1.5 rounded-full bg-[var(--d2-accent)] text-white font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>دسته‌بندی‌ها</span>
              </button>

              <button
                type="button"
                onClick={onOpenFirstStory}
                className="hover:text-[var(--d2-accent)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                استوری‌های روز
              </button>
              <a
                href="#d2-bestsellers"
                className="hover:text-[var(--d2-accent)] transition-colors whitespace-nowrap shrink-0"
              >
                پرفروش‌ترین‌های هفته
              </a>
              <a
                href="#d2-brands"
                className="hover:text-[var(--d2-accent)] transition-colors whitespace-nowrap shrink-0"
              >
                برندها
              </a>
              <a
                href="#d2-special-off"
                className="hover:text-[var(--d2-accent)] transition-colors whitespace-nowrap shrink-0"
              >
                فروش ویژه
              </a>
              <a
                href="#d2-editorial"
                className="hover:text-[var(--d2-accent)] transition-colors whitespace-nowrap shrink-0"
              >
                مجله زیبایی
              </a>
              <a
                href="#d2-faq"
                className="hover:text-[var(--d2-accent)] transition-colors whitespace-nowrap shrink-0"
              >
                سوالی دارید؟
              </a>
            </div>

            <span className="text-[11px] text-[var(--d2-ink-muted)] whitespace-nowrap">
              ارسال رایگان بالای {formatToman(2500000)}
            </span>
          </div>

          {/* Mega Dropdown */}
          {activeMega && megaProduct && (
            <div
              className="hidden lg:block absolute top-full right-4 left-4 mt-2 rounded-3xl d2-glass-surface p-6 z-50"
              onMouseEnter={() => {
                if (megaTimer.current) window.clearTimeout(megaTimer.current);
              }}
            >
              <div className="grid grid-cols-12 gap-6 items-center">
                <div className="col-span-7 grid grid-cols-2 gap-6">
                  {activeMega.columns.map((col) => (
                    <div key={col.heading}>
                      <h3 className="text-xs font-semibold text-[var(--d2-accent)] pb-2 mb-3 border-b border-[var(--d2-border)]">
                        {col.heading}
                      </h3>
                      <ul className="space-y-2">
                        {col.links.map((l) => (
                          <li key={l}>
                            <button
                              type="button"
                              onClick={() => {
                                setActiveMegaKey(null);
                                document
                                  .getElementById('d2-collection')
                                  ?.scrollIntoView({ behavior: 'smooth' });
                              }}
                              className="text-xs text-[var(--d2-ink-sub)] hover:text-[var(--d2-accent)] transition-colors cursor-pointer"
                            >
                              {l}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveMegaKey(null);
                    onQuickViewProduct(megaProduct, megaProduct.shades[0].id);
                  }}
                  className="col-span-5 rounded-2xl bg-[var(--d2-surface-2)] border border-[var(--d2-border)] p-3.5 flex items-center gap-3.5 text-right hover:border-[var(--d2-accent)] transition-colors cursor-pointer"
                >
                  <img
                    src={megaProduct.image}
                    alt={megaProduct.name}
                    className="w-16 h-16 rounded-xl object-cover shrink-0"
                  />
                  <div className="min-w-0 space-y-1">
                    <p className="text-[11px] text-[var(--d2-accent)]">{megaProduct.categoryLabel}</p>
                    <p className="text-xs font-semibold text-[var(--d2-ink)] truncate">
                      {megaProduct.name}
                    </p>
                    <p className="text-xs font-bold text-[var(--d2-ink)] tabular-nums">
                      {formatToman(megaProduct.price)}
                    </p>
                  </div>
                </button>
              </div>
            </div>
          )}
        </header>

        {/* Mobile Drawer */}
        {mobileDrawerOpen && (
          <div className="lg:hidden mt-2 rounded-3xl d2-glass-surface p-4 space-y-3">
            <div className="flex items-center rounded-full bg-[var(--d2-surface-2)] border border-[var(--d2-border)] px-3.5 h-10 gap-2">
              <Search className="w-4 h-4 text-[var(--d2-ink-muted)] shrink-0" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="جستجوی محصول..."
                className="w-full bg-transparent text-xs text-[var(--d2-ink)] outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              {D2_CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    onSelectCategory(c.id);
                    setMobileDrawerOpen(false);
                    document.getElementById('d2-collection')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="p-2.5 rounded-2xl bg-[var(--d2-surface-2)] border border-[var(--d2-border)] text-right text-xs font-medium text-[var(--d2-ink)] cursor-pointer"
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 3. TOP Unboxed Circular Instagram Stories */}
      {storiesSlot}

      {/* 4. Pink Coupon Gift Banner matching Screenshot 7204 */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 pt-3 space-y-5">
        <div className="rounded-[24px] bg-gradient-to-l from-[#FB5698] via-[#E92373] to-[#C8125B] text-white px-5 sm:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
          <div className="flex items-center gap-3.5 text-center sm:text-right">
            <span className="w-11 h-11 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
              <Gift className="w-6 h-6" />
            </span>
            <div>
              <h1 className="d2-display text-lg sm:text-2xl font-bold leading-snug">
                ۳۰۰٬۰۰۰ تومان تخفیف + ارسال رایگان
              </h1>
              <p className="text-xs text-pink-100 mt-0.5">
                ویژه سفارش‌های بالای ۴٬۰۰۰٬۰۰۰ تومان · اعتبار محدود امشب
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopyCoupon}
            className="rounded-2xl bg-white text-[#C8125B] hover:bg-pink-50 px-5 py-2.5 flex items-center gap-3 shadow-sm transition-colors shrink-0 cursor-pointer"
          >
            <div className="text-left">
              <span className="block font-latin-lux text-sm font-bold tracking-wider">GIFT300</span>
              <span className="block text-[10px] text-[#7C7585]">کپی کد تخفیف</span>
            </div>
            <Copy className="w-4 h-4" />
          </button>
        </div>

        {/* 5. Curved Hot-Pink Special Off Showcase Carousel matching Screenshot 7204 */}
        <div
          id="d2-special-off"
          className="rounded-[32px] bg-gradient-to-b from-[#EE2374] via-[#DE1A68] to-[#BF1157] p-4 sm:p-6 shadow-xl relative"
        >
          <div className="flex flex-col lg:flex-row items-stretch gap-5">
            {/* Rightmost Vertical Title Block matching Pinki Off */}
            <div className="lg:w-44 shrink-0 flex lg:flex-col items-center justify-between lg:justify-center text-white text-center gap-4 px-2 py-2">
              <div className="space-y-1">
                <p className="text-xs font-medium text-pink-100">فروش ویژه</p>
                <h2 className="d2-display text-2xl sm:text-3xl font-bold leading-tight">
                  پیشنهاد
                  <br className="hidden lg:inline" /> آف
                </h2>
                <p className="text-[11px] text-pink-100 hidden lg:block pt-1">
                  تخفیف‌های روزانه آتلیه
                </p>
              </div>

              <a
                href="#d2-collection"
                className="px-4 py-2 rounded-full bg-white text-[#C8125B] hover:bg-pink-50 text-xs font-bold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <span>مشاهده همه</span>
                <ChevronLeft className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Horizontal Product Cards Strip inside Hot-Pink Container */}
            <div className="flex-1 min-w-0 relative flex items-center">
              <button
                type="button"
                onClick={() => scrollSpecialOff('prev')}
                aria-label="قبلی"
                className="hidden sm:flex absolute -right-2 z-10 w-8 h-8 rounded-full bg-white/95 text-[#1E1B24] shadow-md items-center justify-center hover:scale-105 transition-transform cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              <div
                ref={offScrollRef}
                className="flex gap-3.5 overflow-x-auto no-scrollbar py-1 w-full"
              >
                {specialOffProducts.map((prod) => {
                  const pct =
                    prod.oldPrice && prod.oldPrice > prod.price
                      ? Math.round(((prod.oldPrice - prod.price) / prod.oldPrice) * 100)
                      : 18;
                  return (
                    <article
                      key={prod.id}
                      className="w-[185px] sm:w-[205px] shrink-0 rounded-[20px] bg-white text-[#1E1B24] p-3 flex flex-col justify-between shadow-sm hover:-translate-y-0.5 transition-transform"
                    >
                      <div>
                        <button
                          type="button"
                          onClick={() => onQuickViewProduct(prod, prod.shades[0].id)}
                          className="aspect-square w-full rounded-2xl overflow-hidden bg-[#F8F8FA] mb-2.5 block cursor-pointer"
                        >
                          <img
                            src={prod.image}
                            alt={prod.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                          />
                        </button>
                        <h3 className="text-xs font-semibold text-[#1E1B24] leading-5 line-clamp-2 min-h-[2.5rem]">
                          <button
                            type="button"
                            onClick={() => onQuickViewProduct(prod, prod.shades[0].id)}
                            className="text-right hover:text-[#E11D6C] cursor-pointer"
                          >
                            {prod.name}
                          </button>
                        </h3>
                      </div>

                      <div className="mt-3 pt-2 border-t border-slate-100 flex items-end justify-between gap-1.5">
                        <span className="px-2 py-0.5 rounded-full bg-[#E11D6C] text-white text-[10px] font-bold tabular-nums shrink-0">
                          {toPersianDigits(pct)}٪
                        </span>
                        <div className="text-left tabular-nums min-w-0">
                          <span className="block text-xs font-bold text-[#1E1B24] truncate">
                            {formatToman(prod.price)}
                          </span>
                          {prod.oldPrice && (
                            <span className="block text-[10px] text-slate-400 line-through truncate">
                              {formatToman(prod.oldPrice)}
                            </span>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onAddToCart(prod.id, prod.shades[0].id)}
                        className="mt-2.5 w-full py-1.5 rounded-xl bg-[#FDF2F8] hover:bg-[#E11D6C] text-[#C8125B] hover:text-white text-[11px] font-semibold transition-colors cursor-pointer"
                      >
                        افزودن به سبد
                      </button>
                    </article>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => scrollSpecialOff('next')}
                aria-label="بعدی"
                className="hidden sm:flex absolute -left-2 z-10 w-8 h-8 rounded-full bg-white/95 text-[#1E1B24] shadow-md items-center justify-center hover:scale-105 transition-transform cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* 6. Six Soft Pastel Quick-Jump Icon Tiles matching Screenshot 7204 */}
        <div className="max-w-3xl mx-auto pt-2 grid grid-cols-3 sm:grid-cols-6 gap-3">
          {quickNavIcons.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() =>
                document.getElementById(item.targetId)?.scrollIntoView({ behavior: 'smooth' })
              }
              className="group flex flex-col items-center gap-2 text-center cursor-pointer"
            >
              <span
                className={`w-14 h-14 rounded-2xl border flex items-center justify-center shadow-xs group-hover:-translate-y-1 transition-transform ${item.bg}`}
              >
                {item.icon}
              </span>
              <span className="text-[11px] font-medium text-[var(--d2-ink-sub)] group-hover:text-[var(--d2-accent)] whitespace-nowrap">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
