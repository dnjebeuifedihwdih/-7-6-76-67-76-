import React, { useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { D3_CATEGORIES, D3_IMAGES, D3_PRODUCTS } from '../../data/demo3Data';
import { Product, ProductCategoryId } from '../../types/store';
import { toPersianDigits } from '../../utils/formatters';
import { GlassProductCard } from './GlassProductCard';

interface Demo3CatalogAndGlossLabProps {
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (productId: string, shadeId: string) => void;
  onAddBundleToCart: (productIds: string[]) => void;
  onQuickView: (product: Product, shadeId: string) => void;
  selectedCategory: ProductCategoryId | 'all';
  onSelectCategory: (cat: ProductCategoryId | 'all') => void;
  selectedBrand: string | 'all';
  onSelectBrand: (brandId: string | 'all') => void;
  searchQuery: string;
  onResetFilters: () => void;
}

type SortOption = 'popular' | 'newest' | 'price-asc' | 'price-desc';

const STUDIO_SHOWCASE_TILES = [
  {
    id: 'st-1',
    title: 'سرم هیالورونیک ۵ بعدی',
    sub: 'آبرسانی عمقی بدون چربی و شفافیت آینه‌ای پوست',
    image: D3_IMAGES.heroSerum,
    productId: 'd3-aqua-serum',
    bg: 'from-[#F9E4D4] to-[#E6B89C]',
  },
  {
    id: 'st-2',
    title: 'ژل‌کرم سرامید و نیاسینامید',
    sub: 'طراوت و بازسازی سد لیپیدی پوست‌های حساس',
    image: D3_IMAGES.creamJar,
    productId: 'd3-hydra-gel-cream',
    bg: 'from-[#FCE7F3] to-[#F3C4D7]',
  },
  {
    id: 'st-3',
    title: 'ضدآفتاب ژلی شفاف SPF50+',
    sub: 'فیلتر نسل جدید بدون رد سفیدی و سنگینی زیر میکاپ',
    image: D3_IMAGES.sunscreenCream,
    productId: 'd3-aqua-spf-gel',
    bg: 'from-[#FEF3C7] to-[#FCD34D]/60',
  },
  {
    id: 'st-4',
    title: 'روغن لب پپتایدی رز کوارتز',
    sub: 'حجم‌دهی طبیعی و درخشش منشوری بدون چسبندگی',
    image: D3_IMAGES.heroGloss,
    productId: 'd3-mirror-lip-oil',
    bg: 'from-[#FFE4E6] to-[#FDA4AF]/70',
  },
];

export const Demo3CatalogAndGlossLab: React.FC<Demo3CatalogAndGlossLabProps> = ({
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
  selectedCategory,
  onSelectCategory,
  selectedBrand,
  onSelectBrand,
  searchQuery,
  onResetFilters,
}) => {
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const dailyRef = useRef<HTMLDivElement | null>(null);
  const newestRef = useRef<HTMLDivElement | null>(null);

  const dailyDeals = useMemo(
    () => D3_PRODUCTS.filter((p) => p.isFlashSale || Boolean(p.oldPrice)).slice(0, 6),
    []
  );
  const newestProducts = useMemo(
    () =>
      D3_PRODUCTS.filter((p) => p.isNewArrival || p.isBestSeller).slice(0, 6),
    []
  );
  const auraLabProducts = useMemo(
    () => D3_PRODUCTS.filter((p) => p.brandId === 'aura-lab').slice(0, 4),
    []
  );
  const lumiereProducts = useMemo(
    () => D3_PRODUCTS.filter((p) => p.brandId === 'lumiere-dew' || p.brandId === 'hydro-kashan').slice(0, 4),
    []
  );

  const filteredProducts = useMemo(() => {
    return D3_PRODUCTS.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (selectedBrand !== 'all' && p.brandId !== selectedBrand) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.trim();
        const hit =
          p.name.includes(q) ||
          p.brand.includes(q) ||
          p.categoryLabel.includes(q) ||
          p.shortDesc.includes(q);
        if (!hit) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'newest') return (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0);
      return b.reviewCount - a.reviewCount;
    });
  }, [selectedCategory, selectedBrand, searchQuery, sortBy]);

  const scrollRow = (ref: React.RefObject<HTMLDivElement | null>, dir: 'prev' | 'next') => {
    ref.current?.scrollBy({ left: dir === 'next' ? -300 : 300, behavior: 'smooth' });
  };

  return (
    <div className="space-y-12 pb-8">
      {/* 1. Signature Full-Bleed Magenta Band: «حراج روزانه» + «جدیدترین‌ها» (Exact 3296 Centerpiece) */}
      <section
        id="d3-daily-off"
        className="bg-gradient-to-b from-[#B8156B] via-[#A1115E] to-[#7D0C49] py-10 sm:py-12 px-4 sm:px-6 text-white space-y-12"
      >
        {/* Part A: حراج روزانه */}
        <div className="max-w-[1400px] mx-auto space-y-6">
          <div className="text-center space-y-1.5">
            <div className="inline-flex items-center gap-3 px-6 py-2 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25">
              <span className="text-xs font-semibold text-pink-100">روزانه</span>
              <h2 className="d3-display text-2xl sm:text-4xl font-bold tracking-tight">حراج</h2>
              <img
                src={D3_IMAGES.botanicals}
                alt=""
                aria-hidden="true"
                className="w-8 h-8 rounded-full object-cover border border-white/70"
              />
            </div>
          </div>

          <div className="relative flex items-center">
            <button
              type="button"
              onClick={() => scrollRow(dailyRef, 'prev')}
              aria-label="قبلی"
              className="hidden sm:flex absolute -right-3 z-10 w-9 h-9 rounded-full d3-glass-overlay text-[#1E141B] items-center justify-center shadow-lg cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <div ref={dailyRef} className="flex gap-4 overflow-x-auto no-scrollbar py-1 w-full">
              {dailyDeals.map((prod) => (
                <div key={prod.id} className="w-[215px] sm:w-[245px] shrink-0">
                  <GlassProductCard
                    product={prod}
                    showPromoTag
                    isWishlisted={wishlistIds.includes(prod.id)}
                    onToggleWishlist={onToggleWishlist}
                    onAddToCart={onAddToCart}
                    onQuickView={onQuickView}
                  />
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollRow(dailyRef, 'next')}
              aria-label="بعدی"
              className="hidden sm:flex absolute -left-3 z-10 w-9 h-9 rounded-full d3-glass-overlay text-[#1E141B] items-center justify-center shadow-lg cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Part B: جدیدترین‌ها */}
        <div id="d3-newest" className="max-w-[1400px] mx-auto space-y-6">
          <div className="text-center">
            <h2 className="d3-display text-2xl sm:text-3xl font-bold inline-flex items-center gap-2">
              <span>جدیدترین‌ها</span>
            </h2>
          </div>

          <div className="relative flex items-center">
            <button
              type="button"
              onClick={() => scrollRow(newestRef, 'prev')}
              aria-label="قبلی"
              className="hidden sm:flex absolute -right-3 z-10 w-9 h-9 rounded-full d3-glass-overlay text-[#1E141B] items-center justify-center shadow-lg cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <div ref={newestRef} className="flex gap-4 overflow-x-auto no-scrollbar py-1 w-full">
              {newestProducts.map((prod) => (
                <div key={prod.id} className="w-[215px] sm:w-[245px] shrink-0">
                  <GlassProductCard
                    product={prod}
                    isWishlisted={wishlistIds.includes(prod.id)}
                    onToggleWishlist={onToggleWishlist}
                    onAddToCart={onAddToCart}
                    onQuickView={onQuickView}
                  />
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollRow(newestRef, 'next')}
              aria-label="بعدی"
              className="hidden sm:flex absolute -left-3 z-10 w-9 h-9 rounded-full d3-glass-overlay text-[#1E141B] items-center justify-center shadow-lg cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. Brand Spotlight 1 («برند منتخب آئورا لب») matching 3296 Centered Pill Header + Show All Card */}
      <section id="d3-brand-1" className="max-w-[1400px] mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex justify-center">
          <div className="d3-glass-pastel rounded-full px-8 py-2.5 flex items-center gap-3 shadow-xs">
            <span className="text-xs font-medium text-[#64505D]">برند منتخب</span>
            <span className="d3-display text-lg font-bold text-[#B8156B]">آئورا لب</span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 items-stretch">
          {auraLabProducts.map((prod) => (
            <GlassProductCard
              key={prod.id}
              product={prod}
              isWishlisted={wishlistIds.includes(prod.id)}
              onToggleWishlist={onToggleWishlist}
              onAddToCart={onAddToCart}
              onQuickView={onQuickView}
            />
          ))}

          <button
            type="button"
            onClick={() => {
              onSelectBrand('aura-lab');
              onSelectCategory('all');
              document.getElementById('d3-catalog')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="col-span-2 sm:col-span-1 min-h-[110px] sm:min-h-[240px] d3-glass-tile rounded-[20px] p-5 flex sm:flex-col items-center justify-center gap-3 text-center group cursor-pointer"
          >
            <span className="w-11 h-11 rounded-full bg-white border border-rose-200 group-hover:bg-[#B8156B] group-hover:text-white text-[#B8156B] flex items-center justify-center transition-colors shadow-xs">
              <ChevronLeft className="w-5 h-5" />
            </span>
            <span className="text-xs font-bold text-[#1E141B]">مشاهده همه</span>
          </button>
        </div>
      </section>

      {/* 3. Brand Spotlight 2 («لومیر دیو و کاشان») matching 3296 */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex justify-center">
          <div className="d3-glass-pastel rounded-full px-8 py-2.5 flex items-center gap-3 shadow-xs">
            <span className="text-xs font-medium text-[#64505D]">برند تخصصی</span>
            <span className="d3-display text-lg font-bold text-[#1E141B]">لومیر دیو · کاشان</span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 items-stretch">
          {lumiereProducts.map((prod) => (
            <GlassProductCard
              key={prod.id}
              product={prod}
              isWishlisted={wishlistIds.includes(prod.id)}
              onToggleWishlist={onToggleWishlist}
              onAddToCart={onAddToCart}
              onQuickView={onQuickView}
            />
          ))}

          <button
            type="button"
            onClick={() => {
              onSelectBrand('lumiere-dew');
              onSelectCategory('all');
              document.getElementById('d3-catalog')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="col-span-2 sm:col-span-1 min-h-[110px] sm:min-h-[240px] d3-glass-tile rounded-[20px] p-5 flex sm:flex-col items-center justify-center gap-3 text-center group cursor-pointer"
          >
            <span className="w-11 h-11 rounded-full bg-white border border-rose-200 group-hover:bg-[#B8156B] group-hover:text-white text-[#B8156B] flex items-center justify-center transition-colors shadow-xs">
              <ChevronLeft className="w-5 h-5" />
            </span>
            <span className="text-xs font-bold text-[#1E141B]">مشاهده همه</span>
          </button>
        </div>
      </section>

      {/* 4. 4-Column Studio Portrait Feature Row matching Bottom Middle of 3296 */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STUDIO_SHOWCASE_TILES.map((tile) => {
            const prod = D3_PRODUCTS.find((p) => p.id === tile.productId) || D3_PRODUCTS[0];
            return (
              <button
                key={tile.id}
                type="button"
                onClick={() => onQuickView(prod, prod.shades[0].id)}
                className="group text-center space-y-3 cursor-pointer"
              >
                <div
                  className={`aspect-square rounded-[22px] overflow-hidden bg-gradient-to-b ${tile.bg} p-4 flex items-center justify-center shadow-sm border border-white`}
                >
                  <img
                    src={tile.image}
                    alt={tile.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full rounded-2xl object-cover shadow-md group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="px-2 space-y-1">
                  <h3 className="d3-display text-base font-bold text-[#1E141B] group-hover:text-[#B8156B] transition-colors">
                    {tile.title}
                  </h3>
                  <p className="text-[11px] text-[#64505D] line-clamp-2">{tile.sub}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 5. Interactive Full Catalog Filter & Grid (#d3-catalog) */}
      <section id="d3-catalog" className="max-w-[1400px] mx-auto px-4 sm:px-6 space-y-5 pt-2">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-3 border-b border-rose-200/70">
          <div>
            <h2 className="d3-display text-xl sm:text-2xl font-bold text-[#1E141B]">
              کل مجموعه فروشگاه آرکا بیوتی ۳
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 max-w-full">
            <div className="w-full sm:w-auto max-w-full flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
              <button
                type="button"
                onClick={() => {
                  onSelectCategory('all');
                  onSelectBrand('all');
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === 'all' && selectedBrand === 'all'
                    ? 'bg-[#B8156B] text-white'
                    : 'bg-white border border-rose-200/80 text-[#1E141B]'
                }`}
              >
                همه ({toPersianDigits(D3_PRODUCTS.length)})
              </button>
              {D3_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-[#B8156B] text-white'
                      : 'bg-white border border-rose-200/80 text-[#1E141B]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="مرتب‌سازی"
              className="h-9 px-3 rounded-xl bg-white border border-rose-200 text-xs font-semibold text-[#1E141B] outline-none cursor-pointer"
            >
              <option value="popular">محبوب‌ترین</option>
              <option value="newest">جدیدترین</option>
              <option value="price-asc">ارزان‌ترین</option>
              <option value="price-desc">گران‌ترین</option>
            </select>
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredProducts.map((product) => (
              <GlassProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={onAddToCart}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        ) : (
          <div className="d3-porcelain-card rounded-2xl p-10 text-center space-y-3">
            <p className="text-sm font-bold text-[#1E141B]">
              محصولی با فیلترهای انتخابی پیدا نشد.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="px-5 py-2.5 rounded-xl bg-[#B8156B] text-white text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>نمایش کل محصولات</span>
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
