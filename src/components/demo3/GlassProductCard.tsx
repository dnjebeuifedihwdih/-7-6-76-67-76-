import React, { useState } from 'react';
import { Heart, ShoppingBag } from 'lucide-react';
import { Product } from '../../types/store';
import { formatToman, getDiscountPercent, toPersianDigits } from '../../utils/formatters';

interface GlassProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (productId: string, shadeId: string) => void;
  onQuickView: (product: Product, shadeId: string) => void;
  showPromoTag?: boolean;
}

export const GlassProductCard: React.FC<GlassProductCardProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
  showPromoTag = false,
}) => {
  const [selectedShadeId, setSelectedShadeId] = useState(product.shades[0].id);
  const discount = getDiscountPercent(product.price, product.oldPrice);

  return (
    <article className="d3-glass-tile rounded-[20px] p-3 flex flex-col justify-between group text-[#1E141B]">
      <div>
        <div className="relative aspect-square rounded-[14px] overflow-hidden bg-[#FDF2F8] mb-2.5">
          <button
            type="button"
            onClick={() => onQuickView(product, selectedShadeId)}
            className="w-full h-full block cursor-pointer"
            aria-label={`مشاهده ${product.name}`}
          >
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </button>

          {showPromoTag && (
            <span className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-[#B8156B] text-white text-[10px] font-semibold">
              آف ویژه + ارسال رایگان
            </span>
          )}

          <button
            type="button"
            onClick={() => onToggleWishlist(product.id)}
            aria-label="افزودن به علاقه‌مندی"
            className={`absolute top-2 left-2 w-7 h-7 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
              isWishlisted
                ? 'bg-[#B8156B] text-white'
                : 'd3-glass-overlay text-[#1E141B] hover:bg-white'
            }`}
          >
            <Heart className="w-3.5 h-3.5" fill={isWishlisted ? 'currentColor' : 'none'} />
          </button>
        </div>

        <h3 className="text-xs sm:text-[13px] font-semibold text-[#1E141B] leading-5 line-clamp-2 min-h-[2.5rem]">
          <button
            type="button"
            onClick={() => onQuickView(product, selectedShadeId)}
            className="text-right hover:text-[#B8156B] transition-colors cursor-pointer"
          >
            {product.name}
          </button>
        </h3>

        {product.shades.length > 1 && (
          <div className="flex items-center gap-1 mt-1.5">
            {product.shades.slice(0, 4).map((sh) => {
              const active = sh.id === selectedShadeId;
              return (
                <button
                  key={sh.id}
                  type="button"
                  onClick={() => setSelectedShadeId(sh.id)}
                  title={sh.name}
                  aria-label={sh.name}
                  className={`w-3 h-3 rounded-full border border-black/15 cursor-pointer transition-transform ${
                    active
                      ? 'scale-115 ring-2 ring-[#B8156B] ring-offset-1 ring-offset-white'
                      : 'opacity-80 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: sh.hex }}
                />
              );
            })}
          </div>
        )}
      </div>

      <div className="mt-3 pt-2.5 border-t border-rose-100 flex items-end justify-between gap-2">
        <button
          type="button"
          onClick={() => onAddToCart(product.id, selectedShadeId)}
          aria-label={`افزودن ${product.name}`}
          className="w-8 h-8 rounded-lg bg-[#FDF2F8] hover:bg-[#B8156B] text-[#B8156B] hover:text-white border border-rose-200/70 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
        </button>

        <div className="flex items-center gap-1.5 min-w-0">
          {discount !== null && discount > 0 && (
            <span className="px-1.5 py-0.5 rounded-md bg-[#B8156B] text-white text-[10px] font-bold tabular-nums shrink-0">
              {toPersianDigits(discount)}٪
            </span>
          )}
          <div className="text-left tabular-nums min-w-0">
            {product.oldPrice && (
              <span className="block text-[10px] text-[#8E7684] line-through truncate">
                {formatToman(product.oldPrice)}
              </span>
            )}
            <span className="block text-xs sm:text-sm font-bold text-[#1E141B] truncate">
              {formatToman(product.price)}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};
