import React, { useState } from 'react';
import { Eye, Heart, Plus, ShoppingBag, Star } from 'lucide-react';
import { Product } from '../../types/store';
import { formatToman, getDiscountPercent, toPersianDigits } from '../../utils/formatters';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (productId: string, shadeId: string) => void;
  onQuickView: (product: Product, activeShadeId: string) => void;
  showStockProgress?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
  showStockProgress = false,
}) => {
  const [selectedShadeId, setSelectedShadeId] = useState(product.shades[0].id);
  const [isHovered, setIsHovered] = useState(false);

  const activeShade =
    product.shades.find((s) => s.id === selectedShadeId) || product.shades[0];
  const discountPercent = getDiscountPercent(product.price, product.oldPrice);

  const badgeClass =
    product.badge === 'تخفیف'
      ? 'bg-[#C81E3D] text-white'
      : product.badge === 'پرفروش'
      ? 'bg-[#171614] text-white'
      : product.badge === 'محدود'
      ? 'bg-[#46362E] text-white'
      : 'bg-white/90 backdrop-blur-sm text-[#171614] border border-black/10';

  const stockPercent =
    product.stockLeft && product.stockTotal
      ? Math.max(8, Math.round((product.stockLeft / product.stockTotal) * 100))
      : 30;

  return (
    <article
      className="group bg-white rounded-2xl border border-black/6 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-14px_rgba(23,22,20,0.14)]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div>
        {/* Real Photo Container */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFECE6]">
          <button
            type="button"
            onClick={() => onQuickView(product, activeShade.id)}
            className="w-full h-full block cursor-pointer text-right"
            aria-label={`مشاهده سریع ${product.name}`}
          >
            <ProductVisual
              image={product.image}
              secondaryImage={product.secondaryImage}
              shadeHex={activeShade.hex}
              alt={product.name}
              isHovered={isHovered}
            />
          </button>

          {/* Single clean badge */}
          {product.badge && (
            <span
              className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-tight ${badgeClass}`}
            >
              {product.badge}
              {discountPercent && product.badge === 'تخفیف'
                ? ` ${toPersianDigits(discountPercent)}٪`
                : ''}
            </span>
          )}

          {/* Action icons top-left */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              aria-label={isWishlisted ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
              className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-sm transition-colors cursor-pointer ${
                isWishlisted
                  ? 'bg-[#C81E3D] text-white'
                  : 'bg-white/90 text-[#171614] hover:bg-white'
              }`}
            >
              <Heart className="w-4 h-4" fill={isWishlisted ? 'currentColor' : 'none'} />
            </button>
            <button
              type="button"
              onClick={() => onQuickView(product, activeShade.id)}
              aria-label={`نمای سریع ${product.name}`}
              className="w-9 h-9 rounded-full flex items-center justify-center bg-white/90 backdrop-blur-sm text-[#171614] hover:bg-white transition-colors cursor-pointer"
            >
              <Eye className="w-4 h-4" />
            </button>
          </div>

          {/* Floating quick-add pill on desktop hover */}
          <button
            type="button"
            onClick={() => onAddToCart(product.id, activeShade.id)}
            className="hidden md:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#171614]/90 hover:bg-[#C81E3D] text-white text-[11px] font-semibold backdrop-blur-sm absolute bottom-3 right-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>افزودن سریع</span>
          </button>
        </div>

        {/* Metadata & Title */}
        <div className="p-4 pb-3">
          <div className="flex items-center justify-between gap-2 text-xs text-[#66635D] mb-1.5">
            <span className="font-medium truncate">{product.brand}</span>
            <div className="flex items-center gap-1 shrink-0 tabular-nums">
              <Star className="w-3.5 h-3.5 fill-[#D48A29] text-[#D48A29]" />
              <span className="font-semibold text-[#171614]">
                {toPersianDigits(product.rating)}
              </span>
              <span className="text-[#8C8982]">
                ({toPersianDigits(product.reviewCount)})
              </span>
            </div>
          </div>

          <h3 className="text-sm font-bold text-[#171614] leading-snug line-clamp-2 min-h-[2.5rem] mb-2.5">
            <button
              type="button"
              onClick={() => onQuickView(product, activeShade.id)}
              className="text-right hover:text-[#C81E3D] transition-colors cursor-pointer"
            >
              {product.name}
            </button>
          </h3>

          {/* Interactive color dots */}
          <div className="flex items-center justify-between gap-2 mb-3 min-h-[1.5rem]">
            <div className="flex items-center gap-1.5 flex-wrap">
              {product.shades.map((shade) => {
                const isSelected = shade.id === activeShade.id;
                return (
                  <button
                    key={shade.id}
                    type="button"
                    onClick={() => setSelectedShadeId(shade.id)}
                    title={shade.name}
                    aria-label={`انتخاب رنگ ${shade.name}`}
                    className={`w-5 h-5 rounded-full transition-transform cursor-pointer border ${
                      isSelected
                        ? 'ring-2 ring-offset-2 ring-[#171614] scale-110 border-white'
                        : 'border-black/15 hover:scale-105'
                    }`}
                    style={{ backgroundColor: shade.hex }}
                  />
                );
              })}
            </div>
            <span className="text-[11px] text-[#66635D] truncate max-w-[115px]">
              {activeShade.name}
            </span>
          </div>

          {/* Flash Sale Stock Bar */}
          {showStockProgress && product.stockLeft && product.stockTotal && (
            <div className="mb-2">
              <div className="flex items-center justify-between text-[11px] mb-1">
                <span className="text-[#C81E3D] font-semibold">
                  تنها {toPersianDigits(product.stockLeft)} عدد باقی‌مانده
                </span>
                <span className="text-[#66635D] tabular-nums">
                  {toPersianDigits(100 - stockPercent)}٪ فروش رفته
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-[#EFECE6] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#C81E3D] transition-all duration-300"
                  style={{ width: `${100 - stockPercent}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Price & Add to Cart */}
      <div className="px-4 pb-4 pt-2.5 border-t border-[#F2F0EB] flex items-center justify-between gap-2">
        <div className="flex flex-col tabular-nums">
          {product.oldPrice && (
            <span className="text-xs text-[#9A958B] line-through">
              {formatToman(product.oldPrice)}
            </span>
          )}
          <span className="text-sm sm:text-base font-extrabold text-[#171614]">
            {formatToman(product.price)}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onAddToCart(product.id, activeShade.id)}
          className="px-3.5 py-2 rounded-full bg-[#171614] hover:bg-[#C81E3D] active:scale-[0.97] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>افزودن</span>
        </button>
      </div>
    </article>
  );
};
