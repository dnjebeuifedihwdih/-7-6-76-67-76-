import React, { useEffect, useState } from 'react';
import {
  ArrowUp,
  CheckCircle2,
  Heart,
  Home,
  Minus,
  Palette,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  User,
  X,
} from 'lucide-react';
import { D3_FREE_SHIPPING_THRESHOLD, D3_PRODUCTS } from '../../data/demo3Data';
import { CartItem, Product } from '../../types/store';
import { formatToman, toPersianDigits } from '../../utils/formatters';

interface Demo3CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (productId: string, shadeId: string, delta: number) => void;
  onRemoveItem: (productId: string, shadeId: string) => void;
  onClearCart: () => void;
  onShowToast: (msg: string) => void;
}

export const Demo3CartDrawer: React.FC<Demo3CartDrawerProps> = ({
  open,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onShowToast,
}) => {
  const [couponInput, setCouponInput] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'gateway' | 'cod'>('gateway');
  const [orderDone, setOrderDone] = useState(false);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => {
    const prod = D3_PRODUCTS.find((p) => p.id === item.productId);
    return sum + (prod ? prod.price * item.quantity : 0);
  }, 0);

  const discountAmount = couponApplied ? Math.round(subtotal * 0.15) : 0;
  const shippingCost =
    subtotal >= D3_FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : 145000;
  const totalPayable = Math.max(0, subtotal - discountAmount + shippingCost);
  const freeProgress = Math.min(100, Math.round((subtotal / D3_FREE_SHIPPING_THRESHOLD) * 100));
  const remainingForFree = Math.max(0, D3_FREE_SHIPPING_THRESHOLD - subtotal);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (code === 'ARKA3' || code === 'AURA15') {
      setCouponApplied(true);
      onShowToast('کد تخفیف ۱۵٪ آرکا بیوتی ۳ با موفقیت اعمال شد.');
    } else {
      onShowToast('کد معتبر نیست — کد «ARKA3» را امتحان کنید.');
    }
  };

  const handleCheckout = () => {
    setOrderDone(true);
    onClearCart();
    setCouponApplied(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-rose-950/35 backdrop-blur-sm flex"
      role="dialog"
      aria-modal="true"
      aria-label="سبد خرید آرکا بیوتی ۳"
    >
      <div className="w-full max-w-md h-full mr-auto bg-[#FFF8FB]/95 backdrop-blur-2xl border-r border-rose-200/80 flex flex-col justify-between shadow-2xl">
        <div className="p-5 border-b border-rose-200/70 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#C2185B]" />
            <h2 className="text-lg font-bold text-[#1E1217]">سبد خرید شما</h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setOrderDone(false);
              onClose();
            }}
            aria-label="بستن سبد خرید"
            className="w-9 h-9 rounded-xl bg-rose-50 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {!orderDone && (
            <div className="rounded-2xl bg-[#FCEBF3] border border-rose-200/80 p-3.5 space-y-2">
              <p className="text-xs font-medium text-[#1E1217]">
                {remainingForFree === 0
                  ? 'تبریک! ارسال سفارش شما رایگان محاسبه شد.'
                  : `${formatToman(remainingForFree)} تا ارسال رایگان به سراسر ایران`}
              </p>
              <div className="h-2 rounded-full bg-white overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#C2185B] transition-all duration-300"
                  style={{ width: `${freeProgress}%` }}
                />
              </div>
            </div>
          )}

          {orderDone ? (
            <div className="rounded-3xl bg-[#FCEBF3] border border-rose-200/80 p-6 text-center space-y-3 mt-6">
              <CheckCircle2 className="w-11 h-11 text-[#C2185B] mx-auto" />
              <h3 className="text-base font-bold text-[#1E1217]">سفارش شما با موفقیت ثبت شد</h3>
              <p className="text-xs text-[#6C4D5A] leading-6">
                کد پیگیری سفارش: <span className="font-latin-glass font-bold">#AG-7721</span> — همکاران ما بسته شما را در نوبت ارسال قرار دادند.
              </p>
              <button
                type="button"
                onClick={() => {
                  setOrderDone(false);
                  onClose();
                }}
                className="px-5 py-2.5 rounded-xl bg-[#C2185B] text-white text-xs font-semibold cursor-pointer"
              >
                بازگشت به فروشگاه
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <p className="text-sm font-bold text-[#1E1217]">سبد خرید شما خالی است</p>
              <p className="text-xs text-[#6C4D5A]">
                از میان سرم‌های آبرسان و روغن لب‌ها انتخاب کنید.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => {
                const prod = D3_PRODUCTS.find((p) => p.id === item.productId);
                if (!prod) return null;
                const shade =
                  prod.shades.find((s) => s.id === item.shadeId) || prod.shades[0];
                return (
                  <div
                    key={`${item.productId}-${item.shadeId}`}
                    className="rounded-2xl bg-white border border-rose-200/75 p-3 flex items-center gap-3"
                  >
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className="w-16 h-16 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0 space-y-1">
                      <p className="text-xs font-bold text-[#1E1217] truncate">{prod.name}</p>
                      <p className="text-[11px] text-[#6C4D5A] flex items-center gap-1.5">
                        <span
                          className="w-2.5 h-2.5 rounded-full border border-rose-200 inline-block"
                          style={{ backgroundColor: shade.hex }}
                        />
                        <span className="truncate">{shade.name}</span>
                      </p>
                      <p className="text-xs font-bold text-[#C2185B] tabular-nums">
                        {formatToman(prod.price * item.quantity)}
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.productId, item.shadeId)}
                        aria-label="حذف کالا"
                        className="text-rose-300 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>

                      <div className="flex items-center gap-1.5 rounded-xl bg-rose-50/70 px-2 py-1 border border-rose-200/70">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.productId, item.shadeId, 1)}
                          aria-label="افزایش تعداد"
                          className="w-5 h-5 flex items-center justify-center text-[#1E1217] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold tabular-nums px-1">
                          {toPersianDigits(item.quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.productId, item.shadeId, -1)}
                          aria-label="کاهش تعداد"
                          className="w-5 h-5 flex items-center justify-center text-[#1E1217] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              <form onSubmit={handleApplyCoupon} className="flex gap-2 pt-2">
                <div className="flex-1 flex items-center gap-2 bg-white rounded-xl px-3.5 h-10 border border-rose-200/80">
                  <Tag className="w-3.5 h-3.5 text-[#C2185B]" />
                  <input
                    type="text"
                    dir="ltr"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="ARKA3"
                    className="w-full bg-transparent text-xs focus:outline-none text-left"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 h-10 rounded-xl bg-[#1E1217] text-white text-xs font-semibold cursor-pointer"
                >
                  اعمال
                </button>
              </form>

              <div className="grid grid-cols-2 gap-2 pt-1">
                {[
                  { id: 'gateway' as const, label: 'درگاه آنلاین شاپرک' },
                  { id: 'cod' as const, label: 'پرداخت در محل' },
                ].map((pm) => (
                  <button
                    key={pm.id}
                    type="button"
                    onClick={() => setPaymentMethod(pm.id)}
                    className={`py-2 px-3 rounded-xl text-[11px] font-semibold border transition-colors cursor-pointer ${
                      paymentMethod === pm.id
                        ? 'bg-[#C2185B] text-white border-[#C2185B]'
                        : 'bg-white border-rose-200/80 text-[#1E1217]'
                    }`}
                  >
                    {pm.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {items.length > 0 && !orderDone && (
          <div className="p-5 border-t border-rose-200/70 space-y-3 bg-[#FCEBF3]/50">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#6C4D5A]">
                <span>جمع اقلام</span>
                <span className="tabular-nums">{formatToman(subtotal)}</span>
              </div>
              {couponApplied && (
                <div className="flex justify-between text-[#C2185B] font-semibold">
                  <span>تخفیف ۱۵٪ (ARKA3)</span>
                  <span className="tabular-nums">− {formatToman(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#6C4D5A]">
                <span>هزینه ارسال</span>
                <span className="tabular-nums">
                  {shippingCost === 0 ? 'رایگان' : formatToman(shippingCost)}
                </span>
              </div>
              <div className="flex justify-between text-sm font-bold text-[#1E1217] pt-2 border-t border-rose-200/70">
                <span>مبلغ قابل پرداخت</span>
                <span className="tabular-nums">{formatToman(totalPayable)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full h-12 rounded-xl bg-[#C2185B] hover:bg-[#9C1348] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              تکمیل سفارش و پرداخت امن
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

interface Demo3WishlistDrawerProps {
  open: boolean;
  onClose: () => void;
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onAddToCart: (productId: string, shadeId: string) => void;
}

export const Demo3WishlistDrawer: React.FC<Demo3WishlistDrawerProps> = ({
  open,
  onClose,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
}) => {
  if (!open) return null;
  const savedProducts = D3_PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <div
      className="fixed inset-0 z-50 bg-rose-950/35 backdrop-blur-sm flex"
      role="dialog"
      aria-modal="true"
      aria-label="لیست علاقه‌مندی‌ها"
    >
      <div className="w-full max-w-md h-full mr-auto bg-[#FFF8FB]/95 backdrop-blur-2xl border-r border-rose-200/80 flex flex-col shadow-2xl">
        <div className="p-5 border-b border-rose-200/70 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-[#C2185B]" />
            <h2 className="text-lg font-bold text-[#1E1217]">منتخب‌های شما</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="w-9 h-9 rounded-xl bg-rose-50 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {savedProducts.length === 0 ? (
            <p className="text-center text-xs text-[#6C4D5A] py-16">
              هنوز محصولی به لیست منتخب‌ها اضافه نکرده‌اید.
            </p>
          ) : (
            savedProducts.map((prod) => (
              <div
                key={prod.id}
                className="rounded-2xl bg-white border border-rose-200/75 p-3 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="w-14 h-14 rounded-xl object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#1E1217] truncate">{prod.name}</p>
                    <p className="text-xs font-bold text-[#C2185B] tabular-nums mt-0.5">
                      {formatToman(prod.price)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onAddToCart(prod.id, prod.shades[0].id)}
                    className="px-3 py-1.5 rounded-lg bg-[#C2185B] text-white text-[11px] font-semibold cursor-pointer"
                  >
                    افزودن
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(prod.id)}
                    aria-label="حذف"
                    className="w-8 h-8 rounded-lg bg-rose-50 border border-rose-200/75 text-[#9C1348] flex items-center justify-center cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

interface Demo3QuickViewModalProps {
  product: Product | null;
  initialShadeId: string | null;
  onClose: () => void;
  onAddToCart: (productId: string, shadeId: string) => void;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
}

export const Demo3QuickViewModal: React.FC<Demo3QuickViewModalProps> = ({
  product,
  initialShadeId,
  onClose,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
}) => {
  const [selectedShade, setSelectedShade] = useState('');

  useEffect(() => {
    if (product) {
      setSelectedShade(initialShadeId || product.shades[0].id);
    }
  }, [product, initialShadeId]);

  if (!product) return null;
  const activeShade =
    product.shades.find((s) => s.id === selectedShade) || product.shades[0];

  return (
    <div
      className="fixed inset-0 z-50 bg-rose-950/45 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div className="bg-[#FFF8FB] rounded-3xl border border-rose-200/80 max-w-3xl w-full overflow-hidden grid grid-cols-1 md:grid-cols-12 max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="md:col-span-5 p-4">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-64 md:h-full object-cover rounded-2xl"
          />
        </div>

        <div className="md:col-span-7 p-5 sm:p-7 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[#C2185B]">
                  {product.brand} · {product.volume}
                </p>
                <h2 className="text-xl font-bold text-[#1E1217] mt-1">{product.name}</h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="بستن"
                className="w-9 h-9 rounded-xl bg-rose-50 flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-[#6C4D5A] leading-7">{product.shortDesc}</p>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#1E1217]">
                طیف انتخابی: {activeShade.name}
              </p>
              <div className="flex flex-wrap gap-2">
                {product.shades.map((sh) => (
                  <button
                    key={sh.id}
                    type="button"
                    onClick={() => setSelectedShade(sh.id)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs cursor-pointer ${
                      sh.id === activeShade.id
                        ? 'bg-white text-[#1E1217] font-bold ring-2 ring-[#C2185B]'
                        : 'bg-rose-50 text-[#6C4D5A]'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-rose-200"
                      style={{ backgroundColor: sh.hex }}
                    />
                    <span>{sh.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-rose-200/75 p-3 space-y-1.5">
              <p className="text-[11px] font-bold text-[#1E1217]">ترکیبات فعال و نحوه مصرف:</p>
              <p className="text-[11px] text-[#6C4D5A]">
                {product.ingredients.join(' · ')}
              </p>
              <p className="text-[11px] text-[#6C4D5A]">{product.howToUse}</p>
            </div>
          </div>

          <div className="pt-3 border-t border-rose-200/70 flex items-center justify-between gap-3">
            <div>
              <p className="text-base font-bold text-[#1E1217] tabular-nums">
                {formatToman(product.price)}
              </p>
              {product.oldPrice && (
                <p className="text-[11px] text-[#9D7A8C] line-through tabular-nums">
                  {formatToman(product.oldPrice)}
                </p>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label="افزودن به منتخب"
                className={`w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer ${
                  isWishlisted ? 'bg-[#C2185B] text-white' : 'bg-rose-50 text-[#1E1217]'
                }`}
              >
                <Heart className="w-4 h-4" fill={isWishlisted ? 'currentColor' : 'none'} />
              </button>
              <button
                type="button"
                onClick={() => {
                  onAddToCart(product.id, activeShade.id);
                  onClose();
                }}
                className="h-10 px-5 rounded-xl bg-[#C2185B] hover:bg-[#9C1348] text-white text-xs font-semibold cursor-pointer"
              >
                افزودن به سبد خرید
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface Demo3AccountModalProps {
  open: boolean;
  onClose: () => void;
  onShowToast: (msg: string) => void;
}

export const Demo3AccountModal: React.FC<Demo3AccountModalProps> = ({
  open,
  onClose,
  onShowToast,
}) => {
  const [phone, setPhone] = useState('۰۹۱۲۴۸۳۹۲۱۰');
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-rose-950/45 backdrop-blur-md flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="حساب کاربری آرکا بیوتی ۳"
    >
      <div className="bg-[#FFF8FB] rounded-3xl border border-rose-200/80 max-w-md w-full p-6 space-y-5 shadow-2xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <User className="w-5 h-5 text-[#C2185B]" />
            <h2 className="text-lg font-bold text-[#1E1217]">باشگاه مشتریان آرکا بیوتی ۳</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="w-8 h-8 rounded-xl bg-rose-50 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="rounded-2xl bg-[#C2185B] p-4 text-white space-y-2">
          <p className="text-xs opacity-90">سطح عضویت فعلی</p>
          <p className="d3-display text-lg font-bold">آرکا رز پلاس</p>
          <p className="text-xs opacity-90 tabular-nums">امتیاز قابل تبدیل: ۱,۲۵۰ امتیاز</p>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-semibold text-[#1E1217] block">
            ورود سریع با شماره موبایل
          </label>
          <input
            type="text"
            dir="ltr"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full h-11 rounded-xl bg-white px-4 text-xs border border-rose-200/80 focus:outline-none text-left"
          />
        </div>

        <button
          type="button"
          onClick={() => {
            onShowToast('کد تایید به شماره موبایل شما ارسال شد.');
            onClose();
          }}
          className="w-full h-11 rounded-xl bg-[#1E1217] hover:bg-[#C2185B] text-white text-xs font-semibold transition-colors cursor-pointer"
        >
          دریافت رمز یک‌بارمصرف
        </button>
      </div>
    </div>
  );
};

interface Demo3FloatingControlsProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenAccount: () => void;
}

export const Demo3FloatingControls: React.FC<Demo3FloatingControlsProps> = ({
  cartCount,
  onOpenCart,
  onOpenAccount,
}) => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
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
          className="fixed bottom-20 md:bottom-6 left-4 sm:left-6 z-40 w-11 h-11 rounded-xl d3-glass-overlay text-[#C2185B] flex items-center justify-center hover:bg-white transition-colors cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      <nav
        aria-label="ناوبری سریع موبایل"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-[56px] d3-glass-nav border-t border-rose-200/80 px-5 flex items-center justify-between"
      >
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex flex-col items-center gap-0.5 text-[#1E1217] cursor-pointer"
        >
          <Home className="w-4 h-4" />
          <span className="text-[10px] font-medium">خانه</span>
        </button>
        <button
          type="button"
          onClick={() =>
            document.getElementById('d3-catalog')?.scrollIntoView({ behavior: 'smooth' })
          }
          className="flex flex-col items-center gap-0.5 text-[#1E1217] cursor-pointer"
        >
          <Palette className="w-4 h-4 text-[#C2185B]" />
          <span className="text-[10px] font-medium">محصولات</span>
        </button>
        <button
          type="button"
          onClick={onOpenCart}
          className="relative flex flex-col items-center gap-0.5 text-[#C2185B] cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4" />
          <span className="text-[10px] font-bold tabular-nums">
            سبد ({toPersianDigits(cartCount)})
          </span>
        </button>
        <button
          type="button"
          onClick={onOpenAccount}
          className="flex flex-col items-center gap-0.5 text-[#1E1217] cursor-pointer"
        >
          <User className="w-4 h-4" />
          <span className="text-[10px] font-medium">حساب</span>
        </button>
      </nav>
    </>
  );
};
