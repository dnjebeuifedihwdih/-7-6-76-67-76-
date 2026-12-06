import React, { useState } from 'react';
import { Check, ChevronLeft, Layers, ShoppingBag } from 'lucide-react';
import {
  BOTANICAL_INGREDIENTS,
  BRANDS,
  BUNDLES,
  CAMPAIGN_IMAGES,
  CONCERNS,
  PRODUCTS,
  TEXTURE_SHOWCASE,
} from '../../data/demo1Data';
import { Product, ProductCategoryId } from '../../types/store';
import { formatToman, getDiscountPercent, toPersianDigits } from '../../utils/formatters';

interface InteractiveAndStorySectionsProps {
  onAddToCart: (productId: string, shadeId: string) => void;
  onAddBundleToCart: (productIds: string[]) => void;
  onSelectBrandFilter: (brandId: string) => void;
  onSelectCategoryFilter: (cat: ProductCategoryId | 'all', concernSearch?: string) => void;
  onQuickViewProduct: (product: Product, shadeId: string) => void;
}

export const InteractiveAndStorySections: React.FC<InteractiveAndStorySectionsProps> = ({
  onAddToCart,
  onAddBundleToCart,
  onSelectBrandFilter,
  onSelectCategoryFilter,
  onQuickViewProduct,
}) => {
  const [activeTextureId, setActiveTextureId] = useState(TEXTURE_SHOWCASE[0].id);
  const [selectedShadeId, setSelectedShadeId] = useState<string | null>(null);
  const [activeIngredientId, setActiveIngredientId] = useState(
    BOTANICAL_INGREDIENTS[0].id
  );

  const activeTexture =
    TEXTURE_SHOWCASE.find((t) => t.id === activeTextureId) || TEXTURE_SHOWCASE[0];
  const textureProduct =
    PRODUCTS.find((p) => p.id === activeTexture.productId) || PRODUCTS[0];
  const activeTextureShade =
    textureProduct.shades.find((s) => s.id === selectedShadeId) ||
    textureProduct.shades[0];

  const activeIngredient =
    BOTANICAL_INGREDIENTS.find((b) => b.id === activeIngredientId) ||
    BOTANICAL_INGREDIENTS[0];

  return (
    <div className="space-y-16 py-10">
      {/* 11. Editorial Texture & Finish Lookbook Studio (replaces old quiz) */}
      <section id="texture-studio" className="max-w-[1440px] mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-3xl border border-black/6 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Macro Texture Real Photo (6 cols) */}
          <div className="lg:col-span-6 relative min-h-[340px] sm:min-h-[440px] bg-[#EFECE6] overflow-hidden">
            <img
              src={activeTexture.image}
              alt={activeTexture.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-all duration-500"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-5 right-5 left-5 flex items-end justify-between gap-4 text-white">
              <div>
                <span className="text-[11px] font-semibold text-[#F4C4CC] block mb-1">
                  {activeTexture.tag}
                </span>
                <p className="text-lg font-black">{textureProduct.name}</p>
              </div>
              <span className="px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-xs font-bold tabular-nums shrink-0">
                {formatToman(textureProduct.price)}
              </span>
            </div>
          </div>

          {/* Interactive Texture Selector & Specs (6 cols) */}
          <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-[#C81E3D] mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C81E3D]" aria-hidden="true" />
                <span>کلکسیون بافت‌ها و فرمولاسیون آرکا</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#171614] mb-3 leading-snug">
                بافت محصول را پیش از خرید حس کنید
              </h2>
              <p className="text-xs sm:text-sm text-[#66635D] leading-7 mb-6">
                از روغن لب‌های آینه‌ای و رژگونه‌های کرمی ذوب‌شونده تا ضدآفتاب‌های کاملاً بی‌رنگ؛ بافت دلخواه خود را انتخاب کنید.
              </p>

              {/* Texture Tabs */}
              <div className="flex flex-wrap gap-2 mb-6">
                {TEXTURE_SHOWCASE.map((item) => {
                  const active = item.id === activeTexture.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveTextureId(item.id);
                        setSelectedShadeId(null);
                      }}
                      className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                        active
                          ? 'bg-[#171614] text-white shadow-xs'
                          : 'bg-[#F7F6F3] text-[#66635D] hover:text-[#171614]'
                      }`}
                    >
                      {item.tabLabel}
                    </button>
                  );
                })}
              </div>

              <div className="bg-[#F7F6F3] rounded-2xl p-5 mb-6 space-y-3">
                <h3 className="text-base sm:text-lg font-extrabold text-[#171614]">
                  {activeTexture.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#66635D] leading-7">
                  {activeTexture.desc}
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-xs font-semibold text-[#171614]">
                  {activeTexture.specs.map((sp) => (
                    <span key={sp} className="inline-flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-[#C81E3D]" />
                      <span>{sp}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Shade selector for the chosen texture */}
              <div className="mb-6">
                <p className="text-xs font-bold text-[#171614] mb-2">
                  رنگ / نسخه انتخابی:{' '}
                  <span className="text-[#C81E3D]">{activeTextureShade.name}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {textureProduct.shades.map((sh) => {
                    const selected = sh.id === activeTextureShade.id;
                    return (
                      <button
                        key={sh.id}
                        type="button"
                        onClick={() => setSelectedShadeId(sh.id)}
                        className={`px-3 py-1.5 rounded-full border text-xs font-medium flex items-center gap-2 cursor-pointer transition-colors ${
                          selected
                            ? 'border-[#171614] bg-[#171614] text-white'
                            : 'border-black/10 bg-white text-[#171614] hover:border-[#171614]'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-white/40"
                          style={{ backgroundColor: sh.hex }}
                        />
                        <span>{sh.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => onAddToCart(textureProduct.id, activeTextureShade.id)}
                className="flex-1 py-3.5 rounded-full bg-[#C81E3D] hover:bg-[#A61530] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>افزودن به سبد خرید</span>
              </button>
              <button
                type="button"
                onClick={() => onQuickViewProduct(textureProduct, activeTextureShade.id)}
                className="px-5 py-3.5 rounded-full bg-white border border-black/10 hover:border-[#171614] text-xs font-bold text-[#171614] cursor-pointer"
              >
                مشاهده جزئیات
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 12. Shop by Concern (with real product photography thumbnails) */}
      <section id="concerns" className="max-w-[1440px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-[#171614]">
              خرید بر اساس نیاز و دغدغه پوست و مو
            </h2>
            <p className="text-xs sm:text-sm text-[#66635D] mt-1">
              انتخاب مستقیم محصولات درمانی با ترکیبات موثر اثبات‌شده
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CONCERNS.map((concern, index) => (
            <button
              key={concern.id}
              type="button"
              onClick={() => {
                onSelectCategoryFilter(
                  concern.id === 'hairfall' ? 'hair' : 'skincare',
                  concern.title.split(' ')[0]
                );
                document
                  .getElementById('catalog-grid')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group bg-white rounded-2xl border border-black/6 hover:border-[#171614]/30 p-4 text-right transition-all hover:-translate-y-0.5 flex items-center justify-between gap-4 cursor-pointer"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#EFECE6] shrink-0">
                  <img
                    src={concern.image}
                    alt={concern.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-[11px] font-semibold text-[#66635D] mb-1">
                    <span className="tabular-nums">۰{toPersianDigits(index + 1)}</span>
                    <span aria-hidden="true">·</span>
                    <span style={{ color: concern.toneHex }}>{concern.activeIngredient}</span>
                  </div>
                  <h3 className="text-sm sm:text-base font-extrabold text-[#171614] group-hover:text-[#C81E3D] transition-colors truncate">
                    {concern.title}
                  </h3>
                  <p className="text-[11px] text-[#66635D] line-clamp-1 mt-0.5">
                    {concern.subtitle}
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-bold text-[#171614] inline-flex items-center gap-0.5 shrink-0">
                <span>{toPersianDigits(concern.productCount)}</span>
                <ChevronLeft className="w-3.5 h-3.5" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* 13. Shop by Brand (Marquee + Clickable Brand Wall) */}
      <section className="bg-white border-y border-black/6 py-10 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-[#171614]">
              برندهای اصیل و منتخب آرکا
            </h2>
            <p className="text-xs sm:text-sm text-[#66635D] mt-1">
              نمایندگی رسمی برندهای پیشرو ایرانی و فرمولاسیون‌های مشترک اروپایی
            </p>
          </div>
          <span className="text-xs text-[#66635D] hidden sm:inline">
            برای فیلتر محصولات روی هر برند کلیک کنید
          </span>
        </div>

        <div className="relative w-full overflow-hidden mb-6 border-y border-black/5 py-3 bg-[#F7F6F3]">
          <div className="flex w-max animate-marquee-rtl gap-8 items-center">
            {[...BRANDS, ...BRANDS].map((brand, idx) => (
              <button
                key={`${brand.id}-${idx}`}
                type="button"
                onClick={() => {
                  onSelectBrandFilter(brand.id);
                  document
                    .getElementById('catalog-grid')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="flex items-center gap-3 px-4 py-1 text-[#171614] hover:text-[#C81E3D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="font-latin font-extrabold tracking-widest text-sm">
                  {brand.englishName}
                </span>
                <span className="text-xs font-bold">{brand.name}</span>
                <span className="text-[#CCC8C0]" aria-hidden="true">
                  /
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {BRANDS.map((brand) => (
            <button
              key={brand.id}
              type="button"
              onClick={() => {
                onSelectBrandFilter(brand.id);
                document
                  .getElementById('catalog-grid')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="rounded-2xl border border-black/6 hover:border-[#171614] bg-[#F7F6F3] hover:bg-white p-3.5 text-center transition-colors cursor-pointer"
            >
              <p className="font-latin text-xs font-extrabold tracking-wider text-[#171614] mb-1 truncate">
                {brand.englishName}
              </p>
              <p className="text-xs font-bold text-[#C81E3D]">{brand.name}</p>
              <p className="text-[11px] text-[#66635D] mt-1 truncate">{brand.origin}</p>
            </button>
          ))}
        </div>
      </section>

      {/* 14. Bundles and Gift Sets (100% Real Photos) */}
      <section id="bundles" className="max-w-[1440px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#C81E3D] mb-1">
              <Layers className="w-4 h-4" />
              <span>خرید اقتصادی ست‌ها و هدایا</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#171614]">
              پکیج‌های روتین پوستی و باکس‌های هدیه
            </h2>
          </div>
          <p className="text-xs text-[#66635D]">
            ارسال در جعبه هدیه لوکس آرکا همراه با کارت یادداشت اختصاصی
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {BUNDLES.map((bundle) => {
            const savings = getDiscountPercent(bundle.bundlePrice, bundle.regularPrice);
            return (
              <div
                key={bundle.id}
                className="bg-white rounded-3xl border border-black/6 p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full bg-[#FDF2F4] text-[#C81E3D] text-[11px] font-bold">
                      {bundle.badge}
                    </span>
                    {savings && (
                      <span className="text-xs font-bold text-[#171614] tabular-nums">
                        {toPersianDigits(savings)}٪ صرفه‌جویی
                      </span>
                    )}
                  </div>

                  {/* Real Photos Collage of Bundle Products */}
                  <div className="grid grid-cols-3 gap-2 mb-5">
                    {bundle.productIds.slice(0, 3).map((pid) => {
                      const prod = PRODUCTS.find((p) => p.id === pid) || PRODUCTS[0];
                      return (
                        <div
                          key={pid}
                          className="aspect-square rounded-2xl bg-[#EFECE6] overflow-hidden"
                        >
                          <img
                            src={prod.image}
                            alt={prod.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        </div>
                      );
                    })}
                  </div>

                  <h3 className="text-lg font-black text-[#171614] mb-1.5">
                    {bundle.title}
                  </h3>
                  <p className="text-xs text-[#66635D] leading-6 mb-4">
                    {bundle.subtitle}
                  </p>

                  <ul className="space-y-1.5 mb-6 border-t border-[#F2F0EB] pt-3">
                    {bundle.itemsSummary.map((item) => (
                      <li
                        key={item}
                        className="text-xs text-[#171614] flex items-center gap-2"
                      >
                        <Check className="w-3.5 h-3.5 text-[#C81E3D] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-black/6 flex items-center justify-between gap-3">
                  <div className="tabular-nums">
                    <p className="text-xs text-[#9A958B] line-through">
                      {formatToman(bundle.regularPrice)}
                    </p>
                    <p className="text-base font-black text-[#171614]">
                      {formatToman(bundle.bundlePrice)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onAddBundleToCart(bundle.productIds)}
                    className="px-4 py-2.5 rounded-full bg-[#171614] hover:bg-[#C81E3D] text-white text-xs font-bold transition-colors whitespace-nowrap cursor-pointer"
                  >
                    افزودن کل پکیج
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 15. Ingredients & Brand Story */}
      <section id="ingredients-story" className="max-w-[1440px] mx-auto px-4 sm:px-6">
        <div className="bg-[#171614] rounded-3xl overflow-hidden text-white grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 relative min-h-[340px] overflow-hidden">
            <img
              src={CAMPAIGN_IMAGES.botanicals}
              alt="عصاره‌های طبیعی زعفران، گل محمدی کاشان، انار ساوه و روغن آرگان"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-6 right-6 left-6">
              <p className="text-xs text-[#E6C7AA] font-medium mb-1">
                آزمایشگاه فرمولاسیون آرکا · ایران
              </p>
              <h2 className="text-2xl font-black leading-snug">
                تلفیق علم روز پوست با گنجینه گیاهی فلات ایران
              </h2>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
            <div>
              <p className="text-xs text-[#E6C7AA] font-semibold mb-4">
                روی هر ماده موثر کلیک کنید تا عملکرد دقیق علمی آن را ببینید:
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
                {BOTANICAL_INGREDIENTS.map((ing) => {
                  const active = ing.id === activeIngredient.id;
                  return (
                    <button
                      key={ing.id}
                      type="button"
                      onClick={() => setActiveIngredientId(ing.id)}
                      className={`p-3 rounded-2xl text-right border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#C81E3D] border-[#C81E3D] text-white'
                          : 'bg-white/5 border-white/12 text-neutral-300 hover:bg-white/10'
                      }`}
                    >
                      <p className="text-xs font-extrabold">{ing.name}</p>
                      <p className="text-[10px] font-latin opacity-80 mt-0.5 truncate">
                        {ing.latin}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="bg-white/6 rounded-2xl border border-white/10 p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h3 className="text-xl font-black text-white">{activeIngredient.name}</h3>
                  <span className="text-xs text-[#E6C7AA]">
                    خاستگاه: {activeIngredient.origin}
                  </span>
                </div>
                <p className="text-sm text-neutral-200 leading-7 mb-4">
                  {activeIngredient.benefit}
                </p>
                <p className="text-xs text-neutral-400">
                  استاندارد خلوص آزمایشگاهی: {activeIngredient.concentration}
                </p>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-white/12 grid grid-cols-3 gap-4 tabular-nums">
              <div>
                <p className="text-xl sm:text-2xl font-black text-white">۱۰۰٪</p>
                <p className="text-[11px] text-neutral-400 mt-0.5">فاقد تست حیوانی (Cruelty-Free)</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-black text-white">فاقد پارابن</p>
                <p className="text-[11px] text-neutral-400 mt-0.5">فرمولاسیون پاک و ایمن</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-black text-white">+۴۵٬۰۰۰</p>
                <p className="text-[11px] text-neutral-400 mt-0.5">سفارش موفق به سراسر ایران</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
