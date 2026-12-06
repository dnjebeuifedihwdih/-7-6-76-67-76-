import React, { useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowUpDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { D2_CATEGORIES, D2_IMAGES, D2_PRODUCTS } from '../../data/demo2Data';
import { Product, ProductCategoryId } from '../../types/store';
import { toPersianDigits } from '../../utils/formatters';
import { LuxuryProductCard } from './LuxuryProductCard';

interface Demo2CollectionAndAtelierProps {
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onAddToCart: (productId: string, shadeId: string) => void;
  onAddBundleToCart: (productIds: string[]) => void;
  onQuickView: (product: Product, shadeId: string) => void;
  selectedCategory: ProductCategoryId | 'all';
  onSelectCategory: (cat: ProductCategoryId | 'all') => void;
  searchQuery: string;
  onResetFilters: () => void;
}

type SortOption = 'popular' | 'newest' | 'price-asc' | 'price-desc';

const PASTEL_CIRCULAR_CATEGORIES: {
  id: ProductCategoryId;
  title: string;
  image: string;
  circleBg: string;
}[] = [
  {
    id: 'skincare',
    title: 'آبرسان و سرم',
    image: D2_IMAGES.creamJar,
    circleBg: 'bg-[#E0F2FE]',
  },
  {
    id: 'skincare',
    title: 'ضد آفتاب',
    image: D2_IMAGES.sunscreenCream,
    circleBg: 'bg-[#FEF3C7]',
  },
  {
    id: 'face',
    title: 'زیرساز و گونه',
    image: D2_IMAGES.candyCheek,
    circleBg: 'bg-[#DCFCE7]',
  },
  {
    id: 'lip',
    title: 'آرایش لب',
    image: D2_IMAGES.popLip,
    circleBg: 'bg-[#FCE7F3]',
  },
];

export const Demo2CollectionAndAtelier: React.FC<Demo2CollectionAndAtelierProps> = ({
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onResetFilters,
}) => {
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const reduced = useReducedMotion();
  const suggestedRef = useRef<HTMLDivElement | null>(null);
  const bestRef = useRef<HTMLDivElement | null>(null);
  const newestRef = useRef<HTMLDivElement | null>(null);

  const filteredProducts = useMemo(() => {
    let items = [...D2_PRODUCTS];
    if (selectedCategory !== 'all') {
      items = items.filter((p) => p.category === selectedCategory);
    }
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      items = items.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q)
      );
    }
    switch (sortBy) {
      case 'newest':
        items.sort((a, b) => Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival)));
        break;
      case 'popular':
        items.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      case 'price-asc':
        items.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        items.sort((a, b) => b.price - a.price);
        break;
    }
    return items;
  }, [selectedCategory, searchQuery, sortBy]);

  const suggestedProducts = useMemo(() => D2_PRODUCTS.slice(0, 6), []);
  const bestSellers = useMemo(
    () => D2_PRODUCTS.filter((p) => p.isBestSeller || p.rating >= 4.9),
    []
  );
  const newestProducts = useMemo(
    () => D2_PRODUCTS.filter((p) => p.isNewArrival),
    []
  );

  const scrollRow = (ref: React.RefObject<HTMLDivElement | null>, dir: 'prev' | 'next') => {
    ref.current?.scrollBy({ left: dir === 'next' ? -300 : 300, behavior: 'smooth' });
  };

  const scrollMotion = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.08 },
        transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
      };

  return (
    <div className="space-y-12 py-10">
      {/* 1. «پیشنهاد نوکتوریا» Horizontal Row matching Screenshot 7204 */}
      <motion.section {...scrollMotion} className="max-w-[1400px] mx-auto px-4 sm:px-6 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-6 rounded-full bg-[var(--d2-accent)]" />
            <h2 className="d2-display text-lg sm:text-xl font-bold text-[var(--d2-ink)]">
              پیشنهاد ویژه آرکا بیوتی ۲
            </h2>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollRow(suggestedRef, 'prev')}
              aria-label="قبلی"
              className="w-8 h-8 rounded-full bg-[var(--d2-surface)] border border-[var(--d2-border)] flex items-center justify-center text-[var(--d2-ink)] cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollRow(suggestedRef, 'next')}
              aria-label="بعدی"
              className="w-8 h-8 rounded-full bg-[var(--d2-surface)] border border-[var(--d2-border)] flex items-center justify-center text-[var(--d2-ink)] cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div ref={suggestedRef} className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
          {suggestedProducts.map((p) => (
            <div key={p.id} className="w-[215px] sm:w-[235px] shrink-0">
              <LuxuryProductCard
                product={p}
                compact
                isWishlisted={wishlistIds.includes(p.id)}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={onAddToCart}
                onQuickView={onQuickView}
              />
            </div>
          ))}
        </div>
      </motion.section>

      {/* 2. 4 Pastel Circular Pedestal Category Cards matching Screenshot 7204 */}
      <motion.section {...scrollMotion} className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {PASTEL_CIRCULAR_CATEGORIES.map((cat) => (
            <button
              key={cat.title}
              type="button"
              onClick={() => {
                onSelectCategory(cat.id);
                document.getElementById('d2-collection')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group rounded-[26px] bg-[var(--d2-surface)] border border-[var(--d2-border)] hover:border-[var(--d2-accent)] p-5 flex flex-col items-center gap-4 shadow-[var(--d2-shadow)] transition-all hover:-translate-y-1 cursor-pointer relative"
            >
              <div
                className={`w-32 h-32 sm:w-36 sm:h-36 rounded-full p-2.5 overflow-hidden flex items-center justify-center ${cat.circleBg}`}
              >
                <img
                  src={cat.image}
                  alt={cat.title}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full rounded-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="w-full flex items-center justify-between pt-1">
                <span className="d2-display text-sm sm:text-base font-bold text-[var(--d2-ink)]">
                  {cat.title}
                </span>
                <span className="w-7 h-7 rounded-full bg-[var(--d2-surface-2)] group-hover:bg-[var(--d2-accent)] text-[var(--d2-ink-muted)] group-hover:text-white flex items-center justify-center transition-colors">
                  <ArrowLeft className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </motion.section>

      {/* 3. «پرفروش‌ترین‌ها» Horizontal Carousel matching Screenshot 7204 */}
      <motion.section
        id="d2-bestsellers"
        {...scrollMotion}
        className="max-w-[1400px] mx-auto px-4 sm:px-6 space-y-4"
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-6 rounded-full bg-[var(--d2-accent)]" />
            <h2 className="d2-display text-lg sm:text-xl font-bold text-[var(--d2-ink)]">
              پرفروش‌ترین‌ها
            </h2>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollRow(bestRef, 'prev')}
              aria-label="قبلی"
              className="w-8 h-8 rounded-full bg-[var(--d2-surface)] border border-[var(--d2-border)] flex items-center justify-center text-[var(--d2-ink)] cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollRow(bestRef, 'next')}
              aria-label="بعدی"
              className="w-8 h-8 rounded-full bg-[var(--d2-surface)] border border-[var(--d2-border)] flex items-center justify-center text-[var(--d2-ink)] cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <a
              href="#d2-collection"
              className="px-3 sm:px-3.5 py-1.5 rounded-full bg-[var(--d2-surface)] border border-[var(--d2-border)] text-[11px] sm:text-xs font-semibold text-[var(--d2-accent)] hover:border-[var(--d2-accent)] transition-colors whitespace-nowrap"
            >
              مشاهده همه
            </a>
          </div>
        </div>

        <div ref={bestRef} className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
          {bestSellers.map((p) => (
            <div key={p.id} className="w-[215px] sm:w-[235px] shrink-0">
              <LuxuryProductCard
                product={p}
                compact
                isWishlisted={wishlistIds.includes(p.id)}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={onAddToCart}
                onQuickView={onQuickView}
              />
            </div>
          ))}
        </div>
      </motion.section>

      {/* 4. Dual Pink-Rose & Plum Promo Banners («سلامت پوست» + «سلامت مو») matching 7204 */}
      <motion.section {...scrollMotion} className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => {
              onSelectCategory('skincare');
              document.getElementById('d2-collection')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group rounded-[28px] overflow-hidden bg-gradient-to-l from-[#FB6FA7] to-[#E11D6C] text-white p-5 sm:p-6 flex items-center justify-between gap-3 sm:gap-4 text-right shadow-lg cursor-pointer"
          >
            <div className="space-y-2 sm:space-y-2.5 min-w-0">
              <h3 className="d2-display text-xl sm:text-3xl font-bold">سلامت پوست</h3>
              <p className="text-xs sm:text-sm text-pink-100">زیبایی ماندگار با عصاره زعفران و هیالورونیک</p>
              <span className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 rounded-full bg-white text-[#C8125B] text-xs font-bold group-hover:scale-105 transition-transform whitespace-nowrap">
                <span>مشاهده و خرید</span>
                <ChevronLeft className="w-3.5 h-3.5" />
              </span>
            </div>
            <img
              src={D2_IMAGES.serumPop}
              alt="سلامت پوست"
              referrerPolicy="no-referrer"
              className="w-24 h-24 sm:w-36 sm:h-36 rounded-2xl object-cover border-2 border-white/50 shrink-0 group-hover:scale-105 transition-transform duration-500"
            />
          </button>

          <button
            type="button"
            onClick={() => {
              onSelectCategory('hair');
              document.getElementById('d2-collection')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group rounded-[28px] overflow-hidden bg-gradient-to-l from-[#D91656] to-[#831843] text-white p-5 sm:p-6 flex items-center justify-between gap-3 sm:gap-4 text-right shadow-lg cursor-pointer"
          >
            <div className="space-y-2 sm:space-y-2.5 min-w-0">
              <h3 className="d2-display text-xl sm:text-3xl font-bold">سلامت مو</h3>
              <p className="text-xs sm:text-sm text-pink-100">درخشش همیشگی با روغن آرگان سردفشار</p>
              <span className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 rounded-full bg-white text-[#831843] text-xs font-bold group-hover:scale-105 transition-transform whitespace-nowrap">
                <span>مشاهده و خرید</span>
                <ChevronLeft className="w-3.5 h-3.5" />
              </span>
            </div>
            <img
              src={D2_IMAGES.hairBrushes}
              alt="سلامت مو"
              referrerPolicy="no-referrer"
              className="w-24 h-24 sm:w-36 sm:h-36 rounded-2xl object-cover border-2 border-white/50 shrink-0 group-hover:scale-105 transition-transform duration-500"
            />
          </button>
        </div>
      </motion.section>

      {/* 5. «جدیدترین‌ها» Horizontal Carousel matching Screenshot 7204 */}
      <motion.section {...scrollMotion} className="max-w-[1400px] mx-auto px-4 sm:px-6 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-6 rounded-full bg-[var(--d2-accent)]" />
            <h2 className="d2-display text-lg sm:text-xl font-bold text-[var(--d2-ink)]">
              جدیدترین‌ها
            </h2>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollRow(newestRef, 'prev')}
              aria-label="قبلی"
              className="w-8 h-8 rounded-full bg-[var(--d2-surface)] border border-[var(--d2-border)] flex items-center justify-center text-[var(--d2-ink)] cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollRow(newestRef, 'next')}
              aria-label="بعدی"
              className="w-8 h-8 rounded-full bg-[var(--d2-surface)] border border-[var(--d2-border)] flex items-center justify-center text-[var(--d2-ink)] cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div ref={newestRef} className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
          {newestProducts.map((p) => (
            <div key={p.id} className="w-[215px] sm:w-[235px] shrink-0">
              <LuxuryProductCard
                product={p}
                compact
                isWishlisted={wishlistIds.includes(p.id)}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={onAddToCart}
                onQuickView={onQuickView}
              />
            </div>
          ))}
        </div>
      </motion.section>

      {/* 6. «محصولات منتخب» Clean 5-Column Grid matching Screenshot 7204 */}
      <motion.section
        id="d2-collection"
        {...scrollMotion}
        className="max-w-[1400px] mx-auto px-4 sm:px-6 space-y-5"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-6 rounded-full bg-[var(--d2-accent)]" />
            <h2 className="d2-display text-lg sm:text-xl font-bold text-[var(--d2-ink)]">
              محصولات منتخب
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-1 p-1 rounded-full bg-[var(--d2-surface)] border border-[var(--d2-border)] overflow-x-auto no-scrollbar max-w-full">
              <button
                type="button"
                onClick={() => onSelectCategory('all')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === 'all'
                    ? 'bg-[var(--d2-accent)] text-white'
                    : 'text-[var(--d2-ink-sub)] hover:text-[var(--d2-ink)]'
                }`}
              >
                همه ({toPersianDigits(D2_PRODUCTS.length)})
              </button>
              {D2_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-[var(--d2-accent)] text-white'
                      : 'text-[var(--d2-ink-sub)] hover:text-[var(--d2-ink)]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <label className="flex items-center gap-2 rounded-full bg-[var(--d2-surface)] border border-[var(--d2-border)] px-3.5 py-1.5 text-xs text-[var(--d2-ink)]">
              <ArrowUpDown className="w-3.5 h-3.5 text-[var(--d2-accent)]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-transparent text-xs font-medium outline-none cursor-pointer"
              >
                <option value="popular" className="bg-[var(--d2-surface)]">
                  محبوب‌ترین
                </option>
                <option value="newest" className="bg-[var(--d2-surface)]">
                  جدیدترین
                </option>
                <option value="price-asc" className="bg-[var(--d2-surface)]">
                  ارزان‌ترین
                </option>
                <option value="price-desc" className="bg-[var(--d2-surface)]">
                  گران‌ترین
                </option>
              </select>
            </label>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-[26px] bg-[var(--d2-surface)] border border-[var(--d2-border)] p-10 text-center space-y-3">
            <p className="text-sm font-semibold text-[var(--d2-ink)]">
              محصولی مطابق جست‌وجوی شما یافت نشد.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="px-5 py-2 rounded-full bg-[var(--d2-accent)] text-white text-xs font-semibold cursor-pointer"
            >
              نمایش همه محصولات
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {filteredProducts.map((product) => (
              <LuxuryProductCard
                key={product.id}
                product={product}
                compact
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={onAddToCart}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        )}
      </motion.section>
    </div>
  );
};
