import React, { useEffect, useState } from 'react';
import {
  ArrowUp,
  Check,
  Heart,
  Home,
  LayoutGrid,
  Minus,
  Package,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  User,
  X,
} from 'lucide-react';
import { D2_FREE_SHIPPING, D2_PRODUCTS } from '../../data/demo2Data';
import { CartItem, Product } from '../../types/store';
import { formatToman, getDiscountPercent, toPersianDigits } from '../../utils/formatters';

/* ---------------- 1. Cart Drawer (Slides from LEFT in RTL) ---------------- */
interface Demo2CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (productId: string, shadeId: string, delta: number) => void;
  onRemoveItem: (productId: string, shadeId: string) => void;
  onClearCart: () => void;
  onShowToast: (msg: string) => void;
}

export const Demo2CartDrawer: React.FC<Demo2CartDrawerProps> = ({
  open,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onShowToast,
}) => {
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(false);
  const [step, setStep] = useState<'cart' | 'checkout' | 'done'>('cart');
  const [paymentMethod, setPaymentMethod] = useState<'shaparak' | 'cod'>('shaparak');
  const [receiverName, setReceiverName] = useState('');
  const [receiverPhone, setReceiverPhone] = useState('');

  useEffect(() => {
    if (!open) setStep('cart');
  }, [open]);

  if (!open) return null;

  const detailedItems = items
    .map((ci) => {
      const product = D2_PRODUCTS.find((p) => p.id === ci.productId);
      if (!product) return null;
      const shade = product.shades.find((s) => s.id === ci.shadeId) || product.shades[0];
      return { ...ci, product, shade };
    })
    .filter(Boolean) as {
    productId: string;
    shadeId: string;
    quantity: number;
    product: Product;
    shade: { id: string; name: string; hex: string };
  }[];

  const subtotal = detailedItems.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const discountAmount = appliedCoupon ? Math.round(subtotal * 0.15) : 0;
  const afterDiscount = Math.max(0, subtotal - discountAmount);
  const shippingCost = afterDiscount >= D2_FREE_SHIPPING || afterDiscount === 0 ? 0 : 95000;
  const grandTotal = afterDiscount + shippingCost;
  const remainingForFree = Math.max(0, D2_FREE_SHIPPING - afterDiscount);
  const progressPct = Math.min(100, Math.round((afterDiscount / D2_FREE_SHIPPING) * 100));

  const applyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponInput.trim().toUpperCase() === 'NOCT15') {
      setAppliedCoupon(true);
      onShowToast('کد تخفیف ۱۵٪ آتلیه NOCT15 اعمال شد.');
    } else {
      onShowToast('کد معتبر نیست. کد NOCT15 را امتحان کنید.');
    }
  };

  const submitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    onClearCart();
    setStep('done');
    onShowToast('سفارش شما با موفقیت در آرکا بیوتی ۲ ثبت شد.');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="سبد خرید آرکا بیوتی ۲"
    >
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

      <div className="relative mr-auto w-full max-w-md bg-[var(--d2-surface)] h-full border-r border-[var(--d2-border)] shadow-2xl flex flex-col justify-between z-10 text-[var(--d2-ink)]">
        <div className="px-6 py-5 border-b border-[var(--d2-border)] flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold">
              {step === 'done' ? 'تایید نهایی سفارش' : 'سبد خرید آرکا بیوتی ۲'}
            </h2>
            <p className="text-xs text-[var(--d2-ink-muted)] mt-0.5 tabular-nums">
              {toPersianDigits(detailedItems.reduce((s, i) => s + i.quantity, 0))} قلم انتخاب‌شده
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن سبد خرید"
            className="w-9 h-9 rounded-full border border-[var(--d2-border-strong)] hover:border-[var(--d2-accent)] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {step === 'cart' && detailedItems.length > 0 && (
          <div className="px-6 py-3.5 bg-[var(--d2-surface-2)] border-b border-[var(--d2-border)]">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="flex items-center gap-2 text-[var(--d2-ink-sub)]">
                <Truck className="w-3.5 h-3.5 text-[var(--d2-accent)]" />
                {remainingForFree === 0
                  ? 'ارسال ویژه آتلیه برای شما رایگان شد'
                  : `${formatToman(remainingForFree)} تا ارسال رایگان`}
              </span>
              <span className="tabular-nums text-[var(--d2-accent)] font-medium">
                {toPersianDigits(progressPct)}٪
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-[var(--d2-border)] overflow-hidden">
              <div
                className="h-full bg-[var(--d2-accent)] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {step === 'done' ? (
            <div className="rounded-3xl bg-[var(--d2-surface-2)] border border-[var(--d2-border)] p-6 text-center space-y-4 my-6">
              <div className="w-12 h-12 mx-auto rounded-full bg-[var(--d2-accent)] text-[var(--d2-accent-ink)] flex items-center justify-center">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold">سفارش شما ثبت و تایید شد</h3>
              <p className="text-xs text-[var(--d2-ink-sub)] leading-6">
                شماره پیگیری آتلیه:{' '}
                <span className="font-latin-lux font-semibold text-[var(--d2-accent)]">
                  #NC-4819
                </span>
              </p>
              <button
                type="button"
                onClick={onClose}
                className="w-full py-3 rounded-full bg-[var(--d2-accent)] text-[var(--d2-accent-ink)] text-xs font-semibold cursor-pointer"
              >
                بازگشت به فروشگاه
              </button>
            </div>
          ) : detailedItems.length === 0 ? (
            <div className="rounded-3xl bg-[var(--d2-surface-2)] border border-[var(--d2-border)] p-8 text-center space-y-4 my-8">
              <ShoppingBag className="w-8 h-8 mx-auto text-[var(--d2-accent)]" />
              <p className="text-sm font-medium">سبد خرید شما در حال حاضر خالی است</p>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 rounded-full bg-[var(--d2-accent)] text-[var(--d2-accent-ink)] text-xs font-semibold cursor-pointer"
              >
                مشاهده کالکشن
              </button>
            </div>
          ) : step === 'cart' ? (
            <>
              <div className="space-y-3">
                {detailedItems.map((item) => (
                  <div
                    key={`${item.productId}-${item.shadeId}`}
                    className="rounded-2xl bg-[var(--d2-surface-2)] border border-[var(--d2-border)] p-3.5 flex items-center gap-3.5"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-16 h-16 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-medium text-[var(--d2-ink)] truncate">
                        {item.product.name}
                      </h4>
                      <div className="flex items-center gap-1.5 mt-1">
                        <span
                          className="w-3 h-3 rounded-full border border-black/15"
                          style={{ backgroundColor: item.shade.hex }}
                        />
                        <span className="text-[11px] text-[var(--d2-ink-muted)] truncate">
                          {item.shade.name}
                        </span>
                      </div>
                      <div className="flex items-center justify-between mt-2.5">
                        <div className="inline-flex items-center gap-2 rounded-full bg-[var(--d2-bg)] border border-[var(--d2-border-strong)] px-2.5 py-1">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.productId, item.shadeId, -1)}
                            aria-label="کاهش تعداد"
                            className="cursor-pointer text-[var(--d2-ink-sub)] hover:text-[var(--d2-ink)]"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-medium tabular-nums px-1">
                            {toPersianDigits(item.quantity)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.productId, item.shadeId, 1)}
                            aria-label="افزایش تعداد"
                            className="cursor-pointer text-[var(--d2-ink-sub)] hover:text-[var(--d2-ink)]"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-xs font-semibold text-[var(--d2-accent)] tabular-nums">
                          {formatToman(item.product.price * item.quantity)}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.productId, item.shadeId)}
                      aria-label="حذف"
                      className="p-1.5 text-[var(--d2-ink-muted)] hover:text-[var(--d2-ink)] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <form
                onSubmit={applyCoupon}
                className="rounded-2xl bg-[var(--d2-surface-2)] border border-[var(--d2-border)] p-3.5 space-y-2.5"
              >
                <label className="text-[11px] text-[var(--d2-ink-sub)] flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-[var(--d2-accent)]" />
                  <span>کد تخفیف آتلیه (NOCT15)</span>
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="NOCT15"
                    dir="ltr"
                    className="flex-1 h-9 px-3.5 rounded-full bg-[var(--d2-bg)] border border-[var(--d2-border-strong)] text-xs font-latin-lux uppercase outline-none"
                  />
                  <button
                    type="submit"
                    className="px-4 h-9 rounded-full bg-[var(--d2-surface)] border border-[var(--d2-border-strong)] hover:bg-[var(--d2-accent)] hover:text-[var(--d2-accent-ink)] text-xs font-medium transition-colors cursor-pointer"
                  >
                    اعمال
                  </button>
                </div>
              </form>
            </>
          ) : (
            <form id="d2-lux-checkout" onSubmit={submitOrder} className="space-y-4">
              <div className="rounded-2xl bg-[var(--d2-surface-2)] border border-[var(--d2-border)] p-4 space-y-3">
                <h3 className="text-sm font-semibold">مشخصات ارسال</h3>
                <input
                  type="text"
                  required
                  value={receiverName}
                  onChange={(e) => setReceiverName(e.target.value)}
                  placeholder="نام و نام خانوادگی تحویل‌گیرنده"
                  className="w-full h-10 px-4 rounded-xl bg-[var(--d2-bg)] border border-[var(--d2-border-strong)] text-xs outline-none"
                />
                <input
                  type="tel"
                  required
                  value={receiverPhone}
                  onChange={(e) => setReceiverPhone(e.target.value)}
                  placeholder="شماره تماس (۰۹۱۲...)"
                  className="w-full h-10 px-4 rounded-xl bg-[var(--d2-bg)] border border-[var(--d2-border-strong)] text-xs outline-none"
                />
                <input
                  type="text"
                  required
                  placeholder="شهر، آدرس دقیق پستی و کد پستی"
                  className="w-full h-10 px-4 rounded-xl bg-[var(--d2-bg)] border border-[var(--d2-border-strong)] text-xs outline-none"
                />
              </div>

              <div className="rounded-2xl bg-[var(--d2-surface-2)] border border-[var(--d2-border)] p-4 space-y-2.5">
                <h3 className="text-sm font-semibold">شیوه پرداخت</h3>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('shaparak')}
                  className={`w-full p-3 rounded-xl border text-right text-xs flex items-center justify-between cursor-pointer ${
                    paymentMethod === 'shaparak'
                      ? 'bg-[var(--d2-surface)] border-[var(--d2-accent)] text-[var(--d2-ink)]'
                      : 'bg-[var(--d2-bg)] border-[var(--d2-border)] text-[var(--d2-ink-sub)]'
                  }`}
                >
                  <span>درگاه آنلاین شاپرک (تمامی کارت‌های شتاب)</span>
                  <ShieldCheck className="w-4 h-4 text-[var(--d2-accent)]" />
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('cod')}
                  className={`w-full p-3 rounded-xl border text-right text-xs flex items-center justify-between cursor-pointer ${
                    paymentMethod === 'cod'
                      ? 'bg-[var(--d2-surface)] border-[var(--d2-accent)] text-[var(--d2-ink)]'
                      : 'bg-[var(--d2-bg)] border-[var(--d2-border)] text-[var(--d2-ink-sub)]'
                  }`}
                >
                  <span>پرداخت در محل هنگام تحویل بسته</span>
                  <Package className="w-4 h-4 text-[var(--d2-accent)]" />
                </button>
              </div>
            </form>
          )}
        </div>

        {detailedItems.length > 0 && step !== 'done' && (
          <div className="p-6 bg-[var(--d2-surface)] border-t border-[var(--d2-border)] space-y-4">
            <div className="space-y-2 text-xs text-[var(--d2-ink-sub)]">
              <div className="flex justify-between">
                <span>جمع کل کالاها</span>
                <span className="tabular-nums text-[var(--d2-ink)]">{formatToman(subtotal)}</span>
              </div>
              {appliedCoupon && (
                <div className="flex justify-between text-[var(--d2-accent)]">
                  <span>تخفیف NOCT15 (۱۵٪)</span>
                  <span className="tabular-nums">- {formatToman(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>هزینه ارسال</span>
                <span className="tabular-nums text-[var(--d2-ink)]">
                  {shippingCost === 0 ? 'رایگان' : formatToman(shippingCost)}
                </span>
              </div>
              <div className="flex justify-between pt-2.5 border-t border-[var(--d2-border)] text-sm font-semibold text-[var(--d2-ink)]">
                <span>مبلغ قابل پرداخت</span>
                <span className="text-[var(--d2-accent)] tabular-nums">
                  {formatToman(grandTotal)}
                </span>
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-3.5 rounded-full bg-[var(--d2-accent)] hover:bg-[var(--d2-accent-hover)] text-[var(--d2-accent-ink)] text-xs font-semibold transition-colors cursor-pointer"
              >
                ادامه و تکمیل خرید
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="px-5 py-3 rounded-full border border-[var(--d2-border-strong)] text-xs font-medium cursor-pointer"
                >
                  بازگشت
                </button>
                <button
                  type="submit"
                  form="d2-lux-checkout"
                  className="flex-1 py-3 rounded-full bg-[var(--d2-accent)] hover:bg-[var(--d2-accent-hover)] text-[var(--d2-accent-ink)] text-xs font-semibold cursor-pointer"
                >
                  ثبت نهایی سفارش
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

/* ---------------- 2. Wishlist Drawer ---------------- */
interface Demo2WishlistDrawerProps {
  open: boolean;
  onClose: () => void;
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onAddToCart: (productId: string, shadeId: string) => void;
}

export const Demo2WishlistDrawer: React.FC<Demo2WishlistDrawerProps> = ({
  open,
  onClose,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
}) => {
  if (!open) return null;
  const items = D2_PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="علاقه‌مندی‌های آرکا بیوتی ۲"
    >
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative mr-auto w-full max-w-md bg-[var(--d2-surface)] h-full border-r border-[var(--d2-border)] shadow-2xl flex flex-col z-10 text-[var(--d2-ink)]">
        <div className="px-6 py-5 border-b border-[var(--d2-border)] flex items-center justify-between">
          <h2 className="text-base font-semibold">
            لیست منتخب ({toPersianDigits(items.length)})
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="w-9 h-9 rounded-full border border-[var(--d2-border-strong)] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-3">
          {items.length === 0 ? (
            <div className="rounded-3xl bg-[var(--d2-surface-2)] border border-[var(--d2-border)] p-8 text-center space-y-3 my-8">
              <Heart className="w-8 h-8 mx-auto text-[var(--d2-accent)]" />
              <p className="text-sm font-medium">محصولی در لیست منتخب وجود ندارد</p>
            </div>
          ) : (
            items.map((p) => (
              <div
                key={p.id}
                className="rounded-2xl bg-[var(--d2-surface-2)] border border-[var(--d2-border)] p-3.5 flex items-center gap-3.5"
              >
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-16 h-16 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-[var(--d2-ink)] truncate">{p.name}</p>
                  <p className="text-xs text-[var(--d2-accent)] mt-1 tabular-nums">
                    {formatToman(p.price)}
                  </p>
                  <div className="flex items-center gap-3 mt-2.5">
                    <button
                      type="button"
                      onClick={() => onAddToCart(p.id, p.shades[0].id)}
                      className="px-3.5 py-1.5 rounded-full bg-[var(--d2-accent)] text-[var(--d2-accent-ink)] text-[11px] font-semibold cursor-pointer"
                    >
                      افزودن به سبد
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(p.id)}
                      className="text-[11px] text-[var(--d2-ink-muted)] hover:text-[var(--d2-ink)] cursor-pointer"
                    >
                      حذف
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

/* ---------------- 3. Contiguous Quick View Modal ---------------- */
interface Demo2QuickViewModalProps {
  product: Product | null;
  initialShadeId: string | null;
  onClose: () => void;
  onAddToCart: (productId: string, shadeId: string, qty?: number) => void;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
}

export const Demo2QuickViewModal: React.FC<Demo2QuickViewModalProps> = ({
  product,
  initialShadeId,
  onClose,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
}) => {
  const [selectedShadeId, setSelectedShadeId] = useState('');
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<'desc' | 'ing' | 'use'>('desc');

  useEffect(() => {
    if (product) {
      setSelectedShadeId(initialShadeId || product.shades[0].id);
      setQty(1);
      setTab('desc');
    }
  }, [product, initialShadeId]);

  if (!product) return null;
  const activeShade =
    product.shades.find((s) => s.id === selectedShadeId) || product.shades[0];
  const discount = getDiscountPercent(product.price, product.oldPrice);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
    >
      <div className="rounded-[36px] bg-[var(--d2-surface)] border border-[var(--d2-border-strong)] max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl text-[var(--d2-ink)]">
        <div className="sticky top-0 z-20 px-6 py-4 bg-[var(--d2-glass)] backdrop-blur-md border-b border-[var(--d2-border)] flex items-center justify-between">
          <span className="text-xs text-[var(--d2-ink-muted)]">
            {product.brand} · {product.categoryLabel} · {product.volume}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="w-8 h-8 rounded-full border border-[var(--d2-border-strong)] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-7 items-start">
          <div className="md:col-span-5">
            <div className="aspect-square rounded-3xl overflow-hidden bg-[var(--d2-surface-2)] relative">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {discount && (
                <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[var(--d2-glass)] text-[var(--d2-accent)] text-xs font-medium">
                  {toPersianDigits(discount)}٪ تخفیف
                </span>
              )}
            </div>
          </div>

          <div className="md:col-span-7 space-y-5">
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-xl sm:text-2xl font-semibold leading-snug">{product.name}</h2>
              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label="افزودن به علاقه‌مندی‌ها"
                className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 cursor-pointer ${
                  isWishlisted
                    ? 'bg-[var(--d2-accent)] text-[var(--d2-accent-ink)] border-[var(--d2-accent)]'
                    : 'border-[var(--d2-border-strong)] text-[var(--d2-ink)]'
                }`}
              >
                <Heart className="w-4 h-4" fill={isWishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>

            <div className="flex items-baseline gap-3 tabular-nums">
              <span className="text-xl font-semibold text-[var(--d2-accent)]">
                {formatToman(product.price)}
              </span>
              {product.oldPrice && (
                <span className="text-xs text-[var(--d2-ink-muted)] line-through">
                  {formatToman(product.oldPrice)}
                </span>
              )}
            </div>

            <div className="space-y-2.5">
              <p className="text-xs text-[var(--d2-ink-muted)]">
                طیف انتخابی:{' '}
                <span className="text-[var(--d2-ink)] font-medium">{activeShade.name}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.shades.map((sh) => (
                  <button
                    key={sh.id}
                    type="button"
                    onClick={() => setSelectedShadeId(sh.id)}
                    className={`px-3.5 py-1.5 rounded-full border text-xs flex items-center gap-2 cursor-pointer ${
                      sh.id === activeShade.id
                        ? 'bg-[var(--d2-surface-2)] border-[var(--d2-accent)] text-[var(--d2-ink)]'
                        : 'border-[var(--d2-border)] text-[var(--d2-ink-sub)]'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-black/15"
                      style={{ backgroundColor: sh.hex }}
                    />
                    <span>{sh.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[var(--d2-surface-2)] border border-[var(--d2-border)] p-4 space-y-3">
              <div className="flex gap-4 border-b border-[var(--d2-border)] pb-2.5 text-xs">
                {[
                  { id: 'desc', label: 'معرفی محصول' },
                  { id: 'ing', label: 'ترکیبات فعال' },
                  { id: 'use', label: 'روش استفاده' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id as typeof tab)}
                    className={`cursor-pointer transition-colors ${
                      tab === t.id
                        ? 'text-[var(--d2-accent)] font-medium'
                        : 'text-[var(--d2-ink-muted)]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {tab === 'desc' && (
                <p className="text-xs text-[var(--d2-ink-sub)] leading-6">{product.shortDesc}</p>
              )}
              {tab === 'ing' && (
                <p className="text-xs text-[var(--d2-ink-sub)] leading-6">
                  {product.ingredients.join(' · ')}
                </p>
              )}
              {tab === 'use' && (
                <p className="text-xs text-[var(--d2-ink-sub)] leading-6">{product.howToUse}</p>
              )}
            </div>

            <div className="flex items-center gap-3 pt-1">
              <div className="inline-flex items-center gap-2.5 rounded-full bg-[var(--d2-bg)] border border-[var(--d2-border-strong)] px-3.5 h-11">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="کاهش"
                  className="cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="text-xs font-semibold tabular-nums w-5 text-center">
                  {toPersianDigits(qty)}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="افزایش"
                  className="cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(product.id, activeShade.id, qty);
                  onClose();
                }}
                className="flex-1 h-11 rounded-full bg-[var(--d2-accent)] hover:bg-[var(--d2-accent-hover)] text-[var(--d2-accent-ink)] text-xs font-semibold transition-colors cursor-pointer"
              >
                افزودن به سبد خرید ({formatToman(product.price * qty)})
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- 4. Account Modal ---------------- */
export const Demo2AccountModal: React.FC<{
  open: boolean;
  onClose: () => void;
  onShowToast: (msg: string) => void;
}> = ({ open, onClose, onShowToast }) => {
  const [phone, setPhone] = useState('');
  const [loggedIn, setLoggedIn] = useState(false);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="rounded-[32px] bg-[var(--d2-surface)] border border-[var(--d2-border-strong)] max-w-md w-full overflow-hidden shadow-2xl text-[var(--d2-ink)]">
        <div className="px-6 py-4 border-b border-[var(--d2-border)] flex items-center justify-between">
          <span className="text-sm font-semibold">حساب کاربری آرکا بیوتی ۲</span>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full border border-[var(--d2-border-strong)] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {loggedIn ? (
            <div className="text-center space-y-3">
              <p className="text-base font-semibold text-[var(--d2-accent)]">عضویت باشگاه مشتریان فعال است</p>
              <p className="text-xs text-[var(--d2-ink-sub)]">
                کد تخفیف خوشامدگویی شما: <span className="font-latin-lux">NOCT15</span>
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 rounded-full bg-[var(--d2-accent)] text-[var(--d2-accent-ink)] text-xs font-semibold cursor-pointer"
              >
                بستن
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!phone.trim()) return;
                setLoggedIn(true);
                onShowToast('ورود به حساب آرکا بیوتی ۲ انجام شد.');
              }}
              className="space-y-3"
            >
              <p className="text-xs text-[var(--d2-ink-sub)] leading-6">
                برای پیگیری سفارش‌ها و دسترسی به کدهای اختصاصی شماره موبایل خود را وارد کنید.
              </p>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                className="w-full h-11 px-4 rounded-full bg-[var(--d2-bg)] border border-[var(--d2-border-strong)] text-xs outline-none"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[var(--d2-accent)] text-[var(--d2-accent-ink)] text-xs font-semibold cursor-pointer"
              >
                ورود به آرکا بیوتی ۲
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

/* ---------------- 5. Rounded Mobile Pill Nav & Scroll-To-Top ---------------- */
export const Demo2FloatingControls: React.FC<{
  cartCount: number;
  onOpenCart: () => void;
  onOpenAccount: () => void;
}> = ({ cartCount, onOpenCart, onOpenAccount }) => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 560);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="بازگشت به بالا"
          className="fixed bottom-20 md:bottom-6 right-5 z-40 w-10 h-10 rounded-full d2-glass-surface text-[var(--d2-accent)] flex items-center justify-center hover:border-[var(--d2-accent)] transition-colors cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      <nav
        aria-label="ناوبری موبایل"
        className="md:hidden fixed bottom-3 inset-x-4 z-40 rounded-full d2-glass-surface h-[52px] px-4 flex items-center justify-around"
      >
        <a
          href="#d2-top"
          className="flex flex-col items-center gap-0.5 text-[10px] text-[var(--d2-ink-sub)]"
        >
          <Home className="w-4 h-4" />
          <span>خانه</span>
        </a>
        <a
          href="#d2-collection"
          className="flex flex-col items-center gap-0.5 text-[10px] text-[var(--d2-ink-sub)]"
        >
          <LayoutGrid className="w-4 h-4" />
          <span>کالکشن</span>
        </a>
        <button
          type="button"
          onClick={onOpenCart}
          className="relative flex flex-col items-center gap-0.5 text-[10px] text-[var(--d2-accent)] cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>سبد ({toPersianDigits(cartCount)})</span>
        </button>
        <button
          type="button"
          onClick={onOpenAccount}
          className="flex flex-col items-center gap-0.5 text-[10px] text-[var(--d2-ink-sub)] cursor-pointer"
        >
          <User className="w-4 h-4" />
          <span>حساب</span>
        </button>
      </nav>
    </>
  );
};
