import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import {
  ANNOUNCEMENTS,
  MEGA_MENU_GROUPS,
  PRODUCTS,
} from '../../data/demo1Data';
import { Product, ProductCategoryId } from '../../types/store';
import { formatToman, toPersianDigits } from '../../utils/formatters';
import { ProductVisual } from './ProductVisual';

interface HeaderAndMegaMenuProps {
  cartCount: number;
  wishlistCount: number;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenAccount: () => void;
  onSelectCategory: (category: ProductCategoryId | 'all') => void;
  onQuickViewProduct: (product: Product, shadeId: string) => void;
  onAddToCart: (productId: string, shadeId: string) => void;
  flashSecondsLeft: number;
  searchInputRef: React.RefObject<HTMLInputElement | null>;
}

export const HeaderAndMegaMenu: React.FC<HeaderAndMegaMenuProps> = ({
  cartCount,
  wishlistCount,
  searchQuery,
  onSearchChange,
  onOpenCart,
  onOpenWishlist,
  onOpenAccount,
  onSelectCategory,
  onQuickViewProduct,
  onAddToCart,
  flashSecondsLeft,
  searchInputRef,
}) => {
  const [announcementIdx, setAnnouncementIdx] = useState(0);
  const [announcementVisible, setAnnouncementVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMegaKey, setActiveMegaKey] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const megaTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setAnnouncementIdx((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 48);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const hours = Math.floor(flashSecondsLeft / 3600);
  const minutes = Math.floor((flashSecondsLeft % 3600) / 60);
  const seconds = flashSecondsLeft % 60;
  const pad = (n: number) => toPersianDigits(String(n).padStart(2, '0'));

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.shades.some((s) => s.name.toLowerCase().includes(q))
    ).slice(0, 6);
  }, [searchQuery]);

  const openMega = (key: string) => {
    if (megaTimeoutRef.current) window.clearTimeout(megaTimeoutRef.current);
    setActiveMegaKey(key);
  };

  const scheduleCloseMega = () => {
    megaTimeoutRef.current = window.setTimeout(() => {
      setActiveMegaKey(null);
    }, 160);
  };

  const navItems: {
    label: string;
    megaKey?: string;
    category?: ProductCategoryId | 'all';
    href?: string;
  }[] = [
    { label: 'آرایش صورت و لب', megaKey: 'makeup', category: 'lip' },
    { label: 'مراقبت پوست', megaKey: 'skincare', category: 'skincare' },
    { label: 'عطر، مو و ابزار', megaKey: 'fragrance_hair', category: 'fragrance' },
    { label: 'پیشنهاد شگفت‌انگیز', href: '#flash-sale' },
    { label: 'استودیو بافت', href: '#texture-studio' },
    { label: 'مجله زیبایی', href: '#beauty-journal' },
  ];

  const activeMegaData = activeMegaKey ? MEGA_MENU_GROUPS[activeMegaKey] : null;
  const megaFeaturedProduct = activeMegaData
    ? PRODUCTS.find((p) => p.id === activeMegaData.featuredProductId) || PRODUCTS[0]
    : null;

  return (
    <div className="relative z-40">
      {/* 1. Sleek Announcement Bar */}
      {announcementVisible && (
        <div className="bg-[#C81E3D] text-white text-xs">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-9 flex items-center justify-between gap-3">
            <div className="hidden sm:flex items-center gap-2 text-[11px] font-medium whitespace-nowrap shrink-0 tabular-nums">
              <span className="opacity-85">پایان شگفت‌انگیز:</span>
              <span className="bg-black/25 px-2.5 py-0.5 rounded-full font-bold">
                {pad(hours)}:{pad(minutes)}:{pad(seconds)}
              </span>
            </div>

            <p className="text-center font-medium truncate flex-1">
              {ANNOUNCEMENTS[announcementIdx]}
            </p>

            <button
              type="button"
              onClick={() => setAnnouncementVisible(false)}
              aria-label="بستن نوار اطلاعیه"
              className="p-1 rounded-full hover:bg-white/15 transition-colors cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* 2. Sticky Modern Floating-Feel Header */}
      <header
        className={`sticky top-10 bg-white/90 backdrop-blur-xl border-b border-black/6 transition-all duration-200 ${
          isScrolled ? 'shadow-[0_12px_32px_-16px_rgba(23,22,20,0.16)]' : ''
        }`}
        onMouseLeave={scheduleCloseMega}
      >
        <div
          className={`max-w-[1440px] mx-auto px-4 sm:px-6 flex items-center justify-between gap-4 lg:gap-8 transition-all duration-200 ${
            isScrolled ? 'h-14' : 'h-[72px]'
          }`}
        >
          {/* Mobile menu trigger + Arka Brand Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="منوی دسته‌بندی‌ها"
              className="lg:hidden p-2 -mr-2 rounded-full text-[#171614] hover:bg-[#EFECE6] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <a
              href="#top"
              className="flex items-center gap-2 whitespace-nowrap shrink-0 group"
            >
              <span className="text-lg sm:text-2xl font-black tracking-tight text-[#171614]">
                آرکا بیوتی ۱
              </span>
              <span className="hidden sm:inline text-xs font-latin font-semibold tracking-[0.22em] text-[#C81E3D]">
                ARKA
              </span>
            </a>
          </div>

          {/* Pill Search Bar with Live Suggestions */}
          <div className="hidden md:block relative flex-1 max-w-md">
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-[#66635D] absolute right-4 pointer-events-none" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => window.setTimeout(() => setSearchFocused(false), 180)}
                placeholder="جستجوی رژلب، سرم زعفران، عطر آرکا..."
                className="w-full h-10 pr-11 pl-8 rounded-full bg-[#EFECE6]/75 border border-transparent focus:border-black/15 focus:bg-white text-sm text-[#171614] placeholder:text-[#78756F] outline-none transition-all"
                aria-label="جستجو در محصولات آرکا"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="پاک کردن جستجو"
                  className="absolute left-3 text-[#66635D] hover:text-[#171614] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {searchFocused && (
              <div className="absolute top-full right-0 left-0 mt-2 bg-white rounded-2xl border border-black/8 shadow-2xl p-3.5 z-50">
                <div className="flex items-center justify-between text-[11px] text-[#66635D] pb-2 mb-2 border-b border-[#F2F0EB]">
                  <span>
                    {searchQuery.trim()
                      ? `نتایج جستجو (${toPersianDigits(searchResults.length)})`
                      : 'پیشنهادهای پرجستجو'}
                  </span>
                  {!searchQuery.trim() && (
                    <div className="flex items-center gap-2">
                      {['زعفران', 'عروس', 'ضدآفتاب'].map((term) => (
                        <button
                          key={term}
                          type="button"
                          onMouseDown={() => onSearchChange(term)}
                          className="text-[#C81E3D] font-semibold hover:underline cursor-pointer"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {searchResults.length === 0 ? (
                  <p className="text-xs text-[#66635D] py-4 text-center">
                    محصولی با این عبارت پیدا نشد. نام برند یا دسته را امتحان کنید.
                  </p>
                ) : (
                  <ul className="divide-y divide-[#F2F0EB]">
                    {searchResults.map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onMouseDown={() => onQuickViewProduct(item, item.shades[0].id)}
                          className="w-full py-2 px-1.5 rounded-xl flex items-center justify-between gap-3 hover:bg-[#F7F6F3] text-right cursor-pointer"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-11 h-11 rounded-xl shrink-0 overflow-hidden bg-[#EFECE6]">
                              <ProductVisual
                                image={item.image}
                                shadeHex={item.shades[0].hex}
                                alt={item.name}
                              />
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-[#171614] truncate">
                                {item.name}
                              </p>
                              <p className="text-[11px] text-[#66635D]">
                                {item.brand} · {item.categoryLabel}
                              </p>
                            </div>
                          </div>
                          <span className="text-xs font-bold text-[#171614] tabular-nums shrink-0">
                            {formatToman(item.price)}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenAccount}
              aria-label="حساب کاربری"
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium text-[#171614] hover:bg-[#EFECE6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <User className="w-4 h-4" />
              <span className="hidden xl:inline">حساب کاربری</span>
            </button>

            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label="لیست علاقه‌مندی‌ها"
              className="relative flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium text-[#171614] hover:bg-[#EFECE6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Heart className="w-4 h-4" />
              <span className="hidden xl:inline">علاقه‌مندی</span>
              {wishlistCount > 0 && (
                <span className="min-w-5 h-5 px-1 rounded-full bg-[#171614] text-white text-[11px] font-bold flex items-center justify-center tabular-nums">
                  {toPersianDigits(wishlistCount)}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label="سبد خرید"
              className="relative flex items-center gap-2 px-4 py-2 rounded-full bg-[#171614] hover:bg-[#C81E3D] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>سبد خرید</span>
              <span className="px-1.5 py-0.5 rounded-full bg-white text-[#171614] text-[11px] font-extrabold tabular-nums">
                {toPersianDigits(cartCount)}
              </span>
            </button>
          </div>
        </div>

        {/* Desktop Nav Row */}
        <nav
          className="hidden lg:block border-t border-black/5 bg-white/70"
          aria-label="ناوبری اصلی فروشگاه"
        >
          <div className="max-w-[1440px] mx-auto px-6 h-11 flex items-center justify-between">
            <ul className="flex items-center gap-7">
              {navItems.map((item) => (
                <li
                  key={item.label}
                  onMouseEnter={() =>
                    item.megaKey ? openMega(item.megaKey) : setActiveMegaKey(null)
                  }
                >
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-xs font-semibold text-[#171614] hover:text-[#C81E3D] transition-colors whitespace-nowrap py-3 inline-flex items-center gap-1"
                    >
                      <span>{item.label}</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        if (item.category) {
                          onSelectCategory(item.category);
                          document
                            .getElementById('catalog-grid')
                            ?.scrollIntoView({ behavior: 'smooth' });
                        }
                        setActiveMegaKey(
                          activeMegaKey === item.megaKey ? null : item.megaKey || null
                        );
                      }}
                      className={`text-xs font-semibold transition-colors whitespace-nowrap py-3 inline-flex items-center gap-1 cursor-pointer ${
                        activeMegaKey === item.megaKey
                          ? 'text-[#C81E3D]'
                          : 'text-[#171614] hover:text-[#C81E3D]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                    </button>
                  )}
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-4 text-[11px] text-[#66635D]">
              <a href="#bundles" className="hover:text-[#171614] font-medium">
                پکیج‌ها و ست هدیه
              </a>
              <span aria-hidden="true">·</span>
              <a href="#faq" className="hover:text-[#171614] font-medium">
                پیگیری سفارش و راهنما
              </a>
            </div>
          </div>
        </nav>

        {/* 3. Mega Menu Panel */}
        {activeMegaData && megaFeaturedProduct && (
          <div
            className="hidden lg:block absolute top-full right-0 left-0 bg-white/95 backdrop-blur-xl border-b border-black/8 shadow-2xl z-50"
            onMouseEnter={() => {
              if (megaTimeoutRef.current) window.clearTimeout(megaTimeoutRef.current);
            }}
            onMouseLeave={scheduleCloseMega}
          >
            <div className="max-w-[1440px] mx-auto px-6 py-7 grid grid-cols-12 gap-8">
              <div className="col-span-7 grid grid-cols-3 gap-6">
                {activeMegaData.columns.map((col) => (
                  <div key={col.heading}>
                    <h4 className="text-xs font-extrabold text-[#171614] pb-2 mb-3 border-b border-black/8">
                      {col.heading}
                    </h4>
                    <ul className="space-y-2">
                      {col.links.map((link) => (
                        <li key={link}>
                          <button
                            type="button"
                            onClick={() => {
                              setActiveMegaKey(null);
                              document
                                .getElementById('catalog-grid')
                                ?.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="text-xs text-[#66635D] hover:text-[#C81E3D] transition-colors cursor-pointer text-right"
                          >
                            {link}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="col-span-3 rounded-2xl border border-black/6 p-4 flex flex-col justify-between bg-[#F7F6F3]">
                <div>
                  <span className="text-[11px] font-semibold text-[#C81E3D] block mb-2">
                    پیشنهاد منتخب این بخش
                  </span>
                  <div className="aspect-[4/3] w-full mb-3 rounded-xl overflow-hidden bg-white">
                    <ProductVisual
                      image={megaFeaturedProduct.image}
                      shadeHex={megaFeaturedProduct.shades[0].hex}
                      alt={megaFeaturedProduct.name}
                    />
                  </div>
                  <p className="text-xs font-bold text-[#171614] mb-1">
                    {megaFeaturedProduct.name}
                  </p>
                  <p className="text-xs text-[#66635D] tabular-nums mb-3">
                    {formatToman(megaFeaturedProduct.price)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onAddToCart(
                        megaFeaturedProduct.id,
                        megaFeaturedProduct.shades[0].id
                      );
                      setActiveMegaKey(null);
                    }}
                    className="flex-1 py-2 rounded-full bg-[#171614] hover:bg-[#C81E3D] text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    افزودن به سبد
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onQuickViewProduct(
                        megaFeaturedProduct,
                        megaFeaturedProduct.shades[0].id
                      );
                      setActiveMegaKey(null);
                    }}
                    className="px-3.5 py-2 rounded-full border border-black/10 text-xs font-medium hover:border-[#171614] cursor-pointer"
                  >
                    جزئیات
                  </button>
                </div>
              </div>

              <div className="col-span-2 rounded-2xl bg-[#171614] text-white p-5 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] text-[#F4C4CC] font-medium block mb-2">
                    کمپین فعال
                  </span>
                  <h5 className="text-base font-extrabold leading-snug mb-2">
                    {activeMegaData.promoTitle}
                  </h5>
                  <p className="text-xs text-neutral-300 leading-6">
                    {activeMegaData.promoSub}
                  </p>
                </div>
                <a
                  href="#flash-sale"
                  onClick={() => setActiveMegaKey(null)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-[#F4C4CC] transition-colors mt-4"
                >
                  <span>مشاهده پیشنهادها</span>
                  <ChevronLeft className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Drawer Nav */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-black/8 px-4 py-4 space-y-4">
            <div className="relative">
              <Search className="w-4 h-4 text-[#66635D] absolute right-3.5 top-3" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="جستجوی محصول یا برند..."
                className="w-full h-10 pr-10 pl-3 rounded-full bg-[#EFECE6] text-sm text-[#171614] outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (item.category) {
                      onSelectCategory(item.category);
                      document
                        .getElementById('catalog-grid')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    } else if (item.href) {
                      document
                        .querySelector(item.href)
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="px-3.5 py-2.5 rounded-xl bg-[#F7F6F3] border border-black/6 text-xs font-semibold text-right text-[#171614] cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>
    </div>
  );
};
