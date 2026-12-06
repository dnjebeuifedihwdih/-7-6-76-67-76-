import React, { useState } from 'react';
import { Heart, Plus } from 'lucide-react';
import { Product } from '../../types/store';
import { formatToman, toPersianDigits } from '../../utils/formatters';

interface LuxuryProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
  onAddToCart: (productId: string, shadeId: string) => void;
  onQuickView: (product: Product, shadeId: string) => void;
  compact?: boolean;
}

export const LuxuryProductCard: React.FC<LuxuryProductCardProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
  compact = false,
}) => {
  const [selectedShadeId, setSelectedShadeId] = useState(product.shades[0].id);
  const activeShade =
    product.shades.find((s) => s.id === selectedShadeId) || product.shades[0];

  const discountPct =
    product.oldPrice && product.oldPrice > product.price
      ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
      : null;

  return (
    <article
      className={`group rounded-[22px] d2-card flex flex-col justify-between ${
        compact ? 'p-3' : 'p-3.5'
      }`}
    >
      <div>
        <div className="relative aspect-square w-full rounded-[16px] overflow-hidden bg-[var(--d2-surface-2)] mb-3">
          <button
            type="button"
            onClick={() => onQuickView(product, activeShade.id)}
            aria-label={`مشاهده ${product.name}`}
            className="w-full h-full block cursor-pointer"
          >
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </button>

          <button
            type="button"
            onClick={() => onToggleWishlist(product.id)}
            aria-label="افزودن به علاقه‌مندی‌ها"
            className={`absolute top-2.5 left-2.5 w-7 h-7 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
              isWishlisted
                ? 'bg-[var(--d2-accent)] text-white border-[var(--d2-accent)]'
                : 'bg-[var(--d2-glass)] text-[var(--d2-ink)] border-[var(--d2-border)] hover:border-[var(--d2-accent)]'
            }`}
          >
            <Heart className="w-3.5 h-3.5" fill={isWishlisted ? 'currentColor' : 'none'} />
          </button>
        </div>

        <h3 className="text-xs sm:text-sm font-semibold text-[var(--d2-ink)] leading-6 line-clamp-2 min-h-[2.75rem]">
          <button
            type="button"
            onClick={() => onQuickView(product, activeShade.id)}
            className="text-right hover:text-[var(--d2-accent)] transition-colors cursor-pointer"
          >
            {product.name}
          </button>
        </h3>

        {!compact && product.shades.length > 1 && (
          <div className="flex items-center gap-1.5 mt-2">
            {product.shades.slice(0, 4).map((sh) => {
              const selected = sh.id === activeShade.id;
              return (
                <button
                  key={sh.id}
                  type="button"
                  onClick={() => setSelectedShadeId(sh.id)}
                  title={sh.name}
                  aria-label={sh.name}
                  className={`w-3.5 h-3.5 rounded-full border border-black/15 cursor-pointer transition-transform ${
                    selected
                      ? 'ring-2 ring-[var(--d2-accent)] ring-offset-1 ring-offset-[var(--d2-surface-card)] scale-110'
                      : 'opacity-80 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: sh.hex }}
                />
              );
            })}
            <span className="text-[10px] text-[var(--d2-ink-muted)] truncate mr-1">
              {activeShade.name}
            </span>
          </div>
        )}
      </div>

      <div className="mt-3 pt-2.5 border-t border-[var(--d2-border)] flex items-end justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          {discountPct !== null && (
            <span className="px-2 py-0.5 rounded-full bg-[var(--d2-accent)] text-white text-[10px] font-bold tabular-nums shrink-0">
              {toPersianDigits(discountPct)}٪
            </span>
          )}
          <div className="tabular-nums min-w-0">
            <span className="block text-xs sm:text-sm font-bold text-[var(--d2-ink)] truncate">
              {formatToman(product.price)}
            </span>
            {product.oldPrice && (
              <span className="block text-[10px] text-[var(--d2-ink-muted)] line-through truncate">
                {formatToman(product.oldPrice)}
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onAddToCart(product.id, activeShade.id)}
          aria-label={`افزودن ${product.name}`}
          className="w-8 h-8 rounded-full bg-[var(--d2-surface-2)] hover:bg-[var(--d2-accent)] text-[var(--d2-ink)] hover:text-white border border-[var(--d2-border)] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </article>
  );
};
