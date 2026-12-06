import React, { useMemo, useRef, useState } from 'react';
import { ArrowUpDown, ChevronLeft, ChevronRight, Flame } from 'lucide-react';
import { BRANDS, CAMPAIGN_IMAGES, CATEGORIES, PRODUCTS } from '../../data/demo1Data';
import { Product, ProductCategoryId } from '../../types/store';
import { toPersianDigits } from '../../utils/formatters';
import { ProductCard } from './ProductCard';

interface CatalogSectionsProps {
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onAddToCart: (productId: string, shadeId: string) => void;
  onQuickView: (product: Product, shadeId: string) => void;
  flashSecondsLeft: number;
  selectedCategory: ProductCategoryId | 'all';
  onSelectCategory: (cat: ProductCategoryId | 'all') => void;
  selectedBrand: string | 'all';
  onSelectBrand: (brandId: string | 'all') => void;
  searchQuery: string;
  onResetFilters: () => void;
}

type BestSellerTab = 'all' | 'lip' | 'eye' | 'face' | 'skincare';
type SortOption = 'newest' | 'popular' | 'price-asc' | 'price-desc';

export const CatalogSections: React.FC<CatalogSectionsProps> = ({
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
  flashSecondsLeft,
  selectedCategory,
  onSelectCategory,
  selectedBrand,
  onSelectBrand,
  searchQuery,
  onResetFilters,
}) => {
  const [bestSellerTab, setBestSellerTab] = useState<BestSellerTab>('all');
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [onlyDiscounted, setOnlyDiscounted] = useState(false);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  const flashProducts = useMemo(() => PRODUCTS.filter((p) => p.isFlashSale), []);

  const bestSellers = useMemo(() => {
    const base = PRODUCTS.filter((p) => p.isBestSeller);
    if (bestSellerTab === 'all') return base;
    return base.filter((p) => p.category === bestSellerTab);
  }, [bestSellerTab]);

  const filteredCatalog = useMemo(() => {
    let list = [...PRODUCTS];
    if (selectedCategory !== 'all') {
      list = list.filter((p) => p.category === selectedCategory);
    }
    if (selectedBrand !== 'all') {
      list = list.filter((p) => p.brandId === selectedBrand);
    }
    if (onlyDiscounted) {
      list = list.filter((p) => Boolean(p.oldPrice));
    }
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.concerns.some((c) => c.toLowerCase().includes(q))
      );
    }

    switch (sortBy) {
      case 'newest':
        list.sort((a, b) => Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival)));
        break;
      case 'popular':
        list.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
    }
    return list;
  }, [selectedCategory, selectedBrand, onlyDiscounted, searchQuery, sortBy]);

  const hours = Math.floor(flashSecondsLeft / 3600);
  const minutes = Math.floor((flashSecondsLeft % 3600) / 60);
  const seconds = flashSecondsLeft % 60;
  const pad = (n: number) => toPersianDigits(String(n).padStart(2, '0'));

  const scrollCarousel = (dir: 'next' | 'prev') => {
    if (!carouselRef.current) return;
    const delta = dir === 'next' ? -340 : 340;
    carouselRef.current.scrollBy({ left: delta, behavior: 'smooth' });
  };

  return (
    <div className="space-y-16 py-6">
      {/* 7. Flash Sale «پیشنهاد شگفت‌انگیز آرکا» */}
      <section id="flash-sale" className="max-w-[1440px] mx-auto px-4 sm:px-6">
        <div className="bg-[#171614] rounded-3xl p-5 sm:p-8 text-white">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-white/12">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[#C81E3D] flex items-center justify-center shrink-0">
                <Flame className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-black">پیشنهاد شگفت‌انگیز امروز</h2>
                <p className="text-xs sm:text-sm text-neutral-300 mt-0.5">
                  تخفیف‌های محدود روزانه روی پرفروش‌ترین محصولات اصل آرکا
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 self-start md:self-auto">
              <span className="text-xs text-neutral-300">زمان باقی‌مانده:</span>
              <div className="flex items-center gap-1.5 tabular-nums" dir="ltr">
                {[pad(hours), pad(minutes), pad(seconds)].map((unit, i) => (
                  <React.Fragment key={i}>
                    <span className="w-10 h-10 rounded-xl bg-white text-[#171614] font-black text-base flex items-center justify-center">
                      {unit}
                    </span>
                    {i < 2 && <span className="text-white font-bold">:</span>}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {flashProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={onAddToCart}
                onQuickView={onQuickView}
                showStockProgress
              />
            ))}
          </div>
        </div>
      </section>

      {/* 8. Best Sellers Carousel with Segmented Tabs */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-[#171614]">
              پرفروش‌ترین‌های آرکا بیوتی
            </h2>
            <p className="text-xs sm:text-sm text-[#66635D] mt-1">
              انتخاب هزاران خریدار تاییدشده در ماه گذشته
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 w-full lg:w-auto">
            <div className="flex items-center gap-1 p-1 rounded-full bg-[#EFECE6] overflow-x-auto no-scrollbar max-w-full">
              {[
                { id: 'all', label: 'همه' },
                { id: 'lip', label: 'لب' },
                { id: 'eye', label: 'چشم' },
                { id: 'face', label: 'صورت' },
                { id: 'skincare', label: 'پوست' },
              ].map((tab) => {
                const active = bestSellerTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setBestSellerTab(tab.id as BestSellerTab)}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#171614] text-white shadow-xs'
                        : 'text-[#66635D] hover:text-[#171614]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="hidden sm:flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollCarousel('prev')}
                aria-label="محصولات قبلی"
                className="w-10 h-10 rounded-full border border-black/10 bg-white hover:border-[#171614] flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel('next')}
                aria-label="محصولات بعدی"
                className="w-10 h-10 rounded-full border border-black/10 bg-white hover:border-[#171614] flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={carouselRef}
          className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth pb-2"
        >
          {bestSellers.map((product) => (
            <div key={product.id} className="w-[260px] sm:w-[285px] shrink-0">
              <ProductCard
                product={product}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={onAddToCart}
                onQuickView={onQuickView}
              />
            </div>
          ))}
        </div>
      </section>

      {/* 9. Three Editorial Campaign Banners */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              kicker: 'کلکسیون فصلی',
              title: 'شب یلدا با تناژهای اناری و عنابی',
              desc: 'ترکیب رژلب مخملی عنابی و روغن لب یاقوتی با بسته‌بندی اختصاصی هدیه.',
              img: CAMPAIGN_IMAGES.lipOilGloss,
              cat: 'lip' as ProductCategoryId,
            },
            {
              kicker: 'روتین نوروزی و بهار',
              title: 'پوست شفاف و آبرسانی عمیق',
              desc: 'سرم‌های ویتامین C زعفران و ضدآفتاب بی‌رنگ بدون حس سنگینی.',
              img: CAMPAIGN_IMAGES.sunscreenCream,
              cat: 'skincare' as ProductCategoryId,
            },
            {
              kicker: 'پیشنهاد ویژه عروس',
              title: 'میکاپ ماندگار ۲۴ ساعته',
              desc: 'کرم‌پودر ابریشمی، پالت شب‌های کویر و ریمل حجم‌دهنده پرشیا.',
              img: CAMPAIGN_IMAGES.perfumeFlacon,
              cat: 'fragrance' as ProductCategoryId,
            },
          ].map((banner) => (
            <div
              key={banner.title}
              className="relative min-h-[260px] rounded-3xl bg-[#171614] text-white overflow-hidden group p-7 flex flex-col justify-between"
            >
              <img
                src={banner.img}
                alt={banner.title}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/42 to-black/20"
                aria-hidden="true"
              />
              <div className="relative z-10">
                <span className="text-[11px] font-semibold text-[#F4C4CC]">
                  {banner.kicker}
                </span>
                <h3 className="text-xl font-black mt-1.5 mb-2 leading-snug">
                  {banner.title}
                </h3>
                <p className="text-xs text-neutral-200 leading-6 max-w-xs">
                  {banner.desc}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onSelectCategory(banner.cat);
                  document
                    .getElementById('catalog-grid')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="relative z-10 self-start mt-4 px-5 py-2.5 rounded-full bg-white text-[#171614] hover:bg-[#C81E3D] hover:text-white text-xs font-bold transition-colors cursor-pointer"
              >
                مشاهده کالکشن
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 10. New Arrivals & Filterable / Sortable Catalog Grid */}
      <section id="catalog-grid" className="max-w-[1440px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 mb-6 border-b border-black/8">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#C81E3D] mb-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C81E3D]" aria-hidden="true" />
              <span>تازه‌های ویترین و کاتالوگ کامل</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#171614]">
              {selectedCategory === 'all'
                ? 'جدیدترین محصولات و کل کاتالوگ'
                : `محصولات ${CATEGORIES.find((c) => c.id === selectedCategory)?.label || ''}`}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setOnlyDiscounted((v) => !v)}
              className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                onlyDiscounted
                  ? 'bg-[#C81E3D] border-[#C81E3D] text-white'
                  : 'bg-white border-black/10 text-[#171614] hover:border-[#171614]'
              }`}
            >
              فقط کالاهای تخفیف‌دار
            </button>

            <label className="flex items-center gap-2 bg-white rounded-full border border-black/10 px-4 py-2 text-xs">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#66635D]" />
              <span className="text-[#66635D]">مرتب‌سازی:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-transparent font-bold text-[#171614] outline-none cursor-pointer"
              >
                <option value="popular">پرفروش‌ترین</option>
                <option value="newest">جدیدترین</option>
                <option value="price-asc">ارزان‌ترین</option>
                <option value="price-desc">گران‌ترین</option>
              </select>
            </label>
          </div>
        </div>

        {/* Category & Brand Filter Chips */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <button
            type="button"
            onClick={() => onSelectCategory('all')}
            className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#171614] border-[#171614] text-white'
                : 'bg-white border-black/8 text-[#66635D] hover:text-[#171614]'
            }`}
          >
            همه دسته‌ها ({toPersianDigits(PRODUCTS.length)})
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#171614] border-[#171614] text-white'
                  : 'bg-white border-black/8 text-[#66635D] hover:text-[#171614]'
              }`}
            >
              {cat.label}
            </button>
          ))}

          {selectedBrand !== 'all' && (
            <button
              type="button"
              onClick={() => onSelectBrand('all')}
              className="px-4 py-2 rounded-full text-xs font-bold bg-[#FDF2F4] border border-[#C81E3D] text-[#C81E3D] cursor-pointer"
            >
              برند: {BRANDS.find((b) => b.id === selectedBrand)?.name} ×
            </button>
          )}
        </div>

        {filteredCatalog.length === 0 ? (
          <div className="bg-white rounded-3xl border border-black/6 p-12 text-center">
            <p className="text-base font-bold text-[#171614] mb-2">
              محصولی با فیلترهای انتخابی یافت نشد
            </p>
            <p className="text-xs text-[#66635D] mb-5">
              فیلتر دسته، برند یا عبارت جستجو را تغییر دهید تا کل محصولات نمایش داده شوند.
            </p>
            <button
              type="button"
              onClick={() => {
                setOnlyDiscounted(false);
                onResetFilters();
              }}
              className="px-6 py-2.5 rounded-full bg-[#171614] text-white text-xs font-semibold hover:bg-[#C81E3D] transition-colors cursor-pointer"
            >
              پاک کردن همه فیلترها
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredCatalog.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={onAddToCart}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
