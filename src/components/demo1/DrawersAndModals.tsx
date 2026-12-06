import React, { useEffect, useState } from 'react';
import {
  ArrowUp,
  CheckCircle2,
  Grid,
  Heart,
  Home,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Star,
  Trash2,
  Truck,
  User,
  X,
} from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD, PRODUCTS } from '../../data/demo1Data';
import { CartItem, Product } from '../../types/store';
import { formatToman, getDiscountPercent, toPersianDigits } from '../../utils/formatters';
import { ProductVisual } from './ProductVisual';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (productId: string, shadeId: string, delta: number) => void;
  onRemoveItem: (productId: string, shadeId: string) => void;
  onClearCart: () => void;
  onShowToast: (msg: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onShowToast,
}) => {
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [paymentMethod, setPaymentMethod] = useState<'online' | 'cod'>('online');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerCity, setCustomerCity] = useState('تهران');
  const [customerAddress, setCustomerAddress] = useState('');

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => {
    const product = PRODUCTS.find((p) => p.id === item.productId);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  const discountAmount = appliedCoupon === 'ARKA15' ? Math.round(subtotal * 0.15) : 0;
  const afterDiscount = Math.max(0, subtotal - discountAmount);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount);
  const shippingCost = afterDiscount >= FREE_SHIPPING_THRESHOLD || afterDiscount === 0 ? 0 : 145000;
  const finalTotal = afterDiscount + shippingCost;
  const freeShippingProgress = Math.min(
    100,
    Math.round((afterDiscount / FREE_SHIPPING_THRESHOLD) * 100)
  );

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponInput.trim().toUpperCase() === 'ARKA15') {
      setAppliedCoupon('ARKA15');
      onShowToast('کد تخفیف ۱۵ درصدی ARKA15 اعمال شد.');
    } else {
      onShowToast('کد تخفیف معتبر نیست. کد نمونه: ARKA15');
    }
  };

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutStep('confirmed');
    onClearCart();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="سبد خرید">
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-xs"
        onClick={() => {
          setCheckoutStep('cart');
          onClose();
        }}
      />

      <aside className="relative z-10 w-full max-w-md bg-white h-full flex flex-col border-r border-black/8 shadow-2xl">
        <div className="px-5 py-4 border-b border-black/6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#C81E3D]" />
            <h2 className="text-base font-black text-[#171614]">
              {checkoutStep === 'cart'
                ? 'سبد خرید شما'
                : checkoutStep === 'checkout'
                ? 'تکمیل اطلاعات ارسال'
                : 'ثبت نهایی سفارش'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setCheckoutStep('cart');
              onClose();
            }}
            aria-label="بستن سبد خرید"
            className="p-1.5 rounded-full hover:bg-[#EFECE6] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {checkoutStep === 'cart' && items.length > 0 && (
          <div className="px-5 py-3 bg-[#F7F6F3] border-b border-black/6">
            <div className="flex items-center gap-2 text-xs mb-2">
              <Truck className="w-4 h-4 text-[#C81E3D] shrink-0" />
              {remainingForFreeShipping === 0 ? (
                <span className="font-bold text-[#2F6E4E]">
                  تبریک! سفارش شما شامل ارسال رایگان سراسری شد.
                </span>
              ) : (
                <span className="text-[#171614]">
                  تنها{' '}
                  <strong className="text-[#C81E3D] tabular-nums">
                    {formatToman(remainingForFreeShipping)}
                  </strong>{' '}
                  تا ارسال رایگان باقی مانده است.
                </span>
              )}
            </div>
            <div className="w-full h-1.5 rounded-full bg-black/10 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  remainingForFreeShipping === 0 ? 'bg-[#2F6E4E]' : 'bg-[#C81E3D]'
                }`}
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-5">
          {checkoutStep === 'confirmed' ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#EEF7F2] text-[#2F6E4E] mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-black text-[#171614]">
                سفارش شما با کد #AK-۴۸۲۹ ثبت شد
              </h3>
              <p className="text-xs text-[#66635D] leading-7">
                {customerName || 'مشتری گرامی'}، سفارش شما در شهر {customerCity} با روش{' '}
                {paymentMethod === 'cod' ? 'پرداخت در محل' : 'پرداخت آنلاین شاپرک'} ثبت گردید و کد رهگیری پیامک شد.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCheckoutStep('cart');
                  onClose();
                }}
                className="px-6 py-3 rounded-full bg-[#171614] text-white text-xs font-bold hover:bg-[#C81E3D] transition-colors cursor-pointer"
              >
                بازگشت به فروشگاه
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#EFECE6] mx-auto flex items-center justify-center text-[#66635D]">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <h3 className="text-base font-extrabold text-[#171614]">
                سبد خرید شما در حال حاضر خالی است
              </h3>
              <p className="text-xs text-[#66635D] leading-6 max-w-xs mx-auto">
                محصولات پیشنهادی آرکا را بررسی کنید و برای خریدهای بالای ۲٬۵۰۰٬۰۰۰ تومان از ارسال رایگان بهره‌مند شوید.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 rounded-full bg-[#171614] text-white text-xs font-bold hover:bg-[#C81E3D] transition-colors cursor-pointer"
              >
                مشاهده ویترین محصولات
              </button>
            </div>
          ) : checkoutStep === 'checkout' ? (
            <form id="checkout-form" onSubmit={handleConfirmOrder} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#171614] mb-1.5">
                  نام و نام خانوادگی تحویل‌گیرنده
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="مثلاً سارا احمدی"
                  className="w-full h-10 px-3.5 rounded-xl bg-[#F7F6F3] border border-black/8 focus:border-[#171614] text-sm outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#171614] mb-1.5">
                    شماره موبایل
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="۰۹۱۲..."
                    className="w-full h-10 px-3.5 rounded-xl bg-[#F7F6F3] border border-black/8 focus:border-[#171614] text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#171614] mb-1.5">
                    شهر
                  </label>
                  <select
                    value={customerCity}
                    onChange={(e) => setCustomerCity(e.target.value)}
                    className="w-full h-10 px-3.5 rounded-xl bg-[#F7F6F3] border border-black/8 text-sm outline-none"
                  >
                    <option value="تهران">تهران</option>
                    <option value="کرج">کرج</option>
                    <option value="مشهد">مشهد</option>
                    <option value="اصفهان">اصفهان</option>
                    <option value="شیراز">شیراز</option>
                    <option value="تبریز">تبریز</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#171614] mb-1.5">
                  آدرس کامل پستی و کد پستی
                </label>
                <textarea
                  required
                  rows={3}
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  placeholder="خیابان، کوچه، پلاک، واحد..."
                  className="w-full p-3.5 rounded-xl bg-[#F7F6F3] border border-black/8 focus:border-[#171614] text-sm outline-none"
                />
              </div>

              <div className="space-y-2 pt-2">
                <p className="text-xs font-bold text-[#171614]">انتخاب روش پرداخت:</p>
                <label className="flex items-center gap-3 p-3 rounded-xl border border-black/8 cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'online'}
                    onChange={() => setPaymentMethod('online')}
                  />
                  <div>
                    <p className="text-xs font-bold text-[#171614]">پرداخت اینترنتی (درگاه شاپرک)</p>
                    <p className="text-[11px] text-[#66635D]">کلیه کارت‌های عضو شتاب</p>
                  </div>
                </label>
                <label className="flex items-center gap-3 p-3 rounded-xl border border-black/8 cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                  />
                  <div>
                    <p className="text-xs font-bold text-[#171614]">پرداخت در محل (کارت‌خوان پیک)</p>
                    <p className="text-[11px] text-[#66635D]">ویژه تهران، کرج و مراکز استان منتخب</p>
                  </div>
                </label>
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              {items.map((item) => {
                const product = PRODUCTS.find((p) => p.id === item.productId);
                if (!product) return null;
                const shade =
                  product.shades.find((s) => s.id === item.shadeId) || product.shades[0];
                return (
                  <div
                    key={`${item.productId}-${item.shadeId}`}
                    className="flex gap-3 pb-4 border-b border-[#F2F0EB]"
                  >
                    <div className="w-20 h-20 rounded-2xl bg-[#EFECE6] shrink-0 overflow-hidden">
                      <ProductVisual
                        image={product.image}
                        shadeHex={shade.hex}
                        alt={product.name}
                      />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-xs font-bold text-[#171614] leading-snug">
                            {product.name}
                          </p>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.productId, item.shadeId)}
                            aria-label="حذف از سبد"
                            className="text-[#9A958B] hover:text-[#C81E3D] cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="flex items-center gap-1.5 text-[11px] text-[#66635D] mt-1">
                          <span
                            className="w-3 h-3 rounded-full border border-black/15"
                            style={{ backgroundColor: shade.hex }}
                          />
                          <span>{shade.name}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 mt-2">
                        <div className="flex items-center rounded-full border border-black/10 overflow-hidden">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.productId, item.shadeId, 1)}
                            aria-label="افزایش تعداد"
                            className="w-7 h-7 flex items-center justify-center hover:bg-[#EFECE6] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-bold tabular-nums">
                            {toPersianDigits(item.quantity)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.productId, item.shadeId, -1)}
                            aria-label="کاهش تعداد"
                            className="w-7 h-7 flex items-center justify-center hover:bg-[#EFECE6] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="text-xs font-extrabold text-[#171614] tabular-nums">
                          {formatToman(product.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}

              <form onSubmit={handleApplyCoupon} className="pt-2 flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="کد تخفیف (مثلاً ARKA15)"
                  className="flex-1 h-9 px-3.5 rounded-full bg-[#F7F6F3] border border-black/8 text-xs outline-none font-latin"
                />
                <button
                  type="submit"
                  className="px-4 h-9 rounded-full bg-[#171614] text-white text-xs font-bold hover:bg-[#C81E3D] transition-colors cursor-pointer"
                >
                  اعمال
                </button>
              </form>
            </div>
          )}
        </div>

        {items.length > 0 && checkoutStep !== 'confirmed' && (
          <div className="p-5 border-t border-black/6 bg-[#F7F6F3] space-y-3">
            <div className="space-y-1.5 text-xs tabular-nums">
              <div className="flex justify-between text-[#66635D]">
                <span>جمع کل کالاها</span>
                <span>{formatToman(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#2F6E4E] font-bold">
                  <span>تخفیف باشگاه (ARKA15)</span>
                  <span>-{formatToman(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#66635D]">
                <span>هزینه ارسال</span>
                <span>{shippingCost === 0 ? 'رایگان' : formatToman(shippingCost)}</span>
              </div>
              <div className="flex justify-between text-sm font-black text-[#171614] pt-2 border-t border-black/8">
                <span>مبلغ قابل پرداخت</span>
                <span className="text-[#C81E3D]">{formatToman(finalTotal)}</span>
              </div>
            </div>

            {checkoutStep === 'cart' ? (
              <button
                type="button"
                onClick={() => setCheckoutStep('checkout')}
                className="w-full py-3.5 rounded-full bg-[#C81E3D] hover:bg-[#A61530] text-white text-sm font-bold transition-colors cursor-pointer"
              >
                ادامه و ثبت سفارش
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setCheckoutStep('cart')}
                  className="px-5 py-3.5 rounded-full border border-black/10 bg-white text-xs font-bold cursor-pointer"
                >
                  بازگشت
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="flex-1 py-3.5 rounded-full bg-[#C81E3D] hover:bg-[#A61530] text-white text-sm font-bold transition-colors cursor-pointer"
                >
                  تایید و ثبت نهایی
                </button>
              </div>
            )}
          </div>
        )}
      </aside>
    </div>
  );
};

interface QuickViewModalProps {
  product: Product | null;
  initialShadeId: string;
  onClose: () => void;
  onAddToCart: (productId: string, shadeId: string) => void;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  initialShadeId,
  onClose,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
}) => {
  const [shadeId, setShadeId] = useState(initialShadeId);
  const [detailTab, setDetailTab] = useState<'desc' | 'ingredients' | 'usage'>('desc');
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  useEffect(() => {
    setShadeId(initialShadeId);
    setDetailTab('desc');
    setActivePhotoIdx(0);
  }, [product, initialShadeId]);

  if (!product) return null;

  const activeShade =
    product.shades.find((s) => s.id === shadeId) || product.shades[0];
  const discount = getDiscountPercent(product.price, product.oldPrice);
  const photos = [product.image, product.secondaryImage];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div className="bg-white rounded-t-3xl sm:rounded-3xl w-full max-w-4xl max-h-[92vh] overflow-y-auto border border-black/8 relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="بستن جزئیات محصول"
          className="absolute top-4 left-4 z-20 w-9 h-9 rounded-full bg-white/90 border border-black/10 flex items-center justify-center hover:border-[#171614] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Dual Real Photo Gallery */}
          <div className="md:col-span-5 bg-[#EFECE6] p-5 flex flex-col justify-between">
            <div className="aspect-[4/3] w-full rounded-2xl bg-white overflow-hidden mb-3">
              <ProductVisual
                image={photos[activePhotoIdx]}
                shadeHex={activeShade.hex}
                alt={product.name}
              />
            </div>

            <div className="grid grid-cols-2 gap-2 mb-3">
              {photos.map((photo, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActivePhotoIdx(idx)}
                  className={`aspect-[16/9] rounded-xl overflow-hidden border-2 cursor-pointer ${
                    activePhotoIdx === idx ? 'border-[#171614]' : 'border-transparent opacity-70'
                  }`}
                >
                  <img
                    src={photo}
                    alt={`${product.name} - تصویر ${toPersianDigits(idx + 1)}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px] text-[#66635D]">
              <div className="bg-white rounded-xl p-2.5">
                <span className="block text-[#9A958B]">حجم / وزن:</span>
                <strong className="text-[#171614]">{product.volume}</strong>
              </div>
              <div className="bg-white rounded-xl p-2.5">
                <span className="block text-[#9A958B]">مبدا فرمول:</span>
                <strong className="text-[#171614]">{product.madeIn}</strong>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between pb-24 md:pb-8">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#66635D] mb-2">
                <span className="font-bold text-[#C81E3D]">{product.brand}</span>
                <span aria-hidden="true">·</span>
                <span>{product.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <Star className="w-3.5 h-3.5 fill-[#D48A29] text-[#D48A29]" />
                  {toPersianDigits(product.rating)} ({toPersianDigits(product.reviewCount)} نظر)
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-black text-[#171614] mb-1">
                {product.name}
              </h2>
              <p className="text-xs font-latin text-[#9A958B] mb-4">{product.englishName}</p>

              <div className="flex items-center gap-3 pb-4 mb-4 border-b border-[#F2F0EB] tabular-nums">
                <span className="text-xl font-black text-[#171614]">
                  {formatToman(product.price)}
                </span>
                {product.oldPrice && (
                  <span className="text-sm text-[#9A958B] line-through">
                    {formatToman(product.oldPrice)}
                  </span>
                )}
                {discount && (
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FDF2F4] text-[#C81E3D] text-xs font-bold">
                    {toPersianDigits(discount)}٪ تخفیف
                  </span>
                )}
              </div>

              <div className="mb-5">
                <p className="text-xs font-bold text-[#171614] mb-2.5">
                  انتخاب رنگ / مدل: <span className="text-[#C81E3D]">{activeShade.name}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.shades.map((sh) => {
                    const selected = sh.id === activeShade.id;
                    return (
                      <button
                        key={sh.id}
                        type="button"
                        onClick={() => setShadeId(sh.id)}
                        className={`px-3 py-1.5 rounded-full border text-xs font-medium flex items-center gap-2 cursor-pointer ${
                          selected
                            ? 'border-[#171614] bg-[#F7F6F3] font-bold'
                            : 'border-black/10 hover:border-[#171614]'
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-full border border-black/15"
                          style={{ backgroundColor: sh.hex }}
                        />
                        <span>{sh.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="border-b border-black/8 flex gap-5 mb-3">
                {[
                  { id: 'desc', label: 'معرفی محصول' },
                  { id: 'ingredients', label: 'ترکیبات موثر' },
                  { id: 'usage', label: 'نحوه مصرف' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setDetailTab(t.id as 'desc' | 'ingredients' | 'usage')}
                    className={`pb-2 text-xs font-bold border-b-2 transition-colors cursor-pointer ${
                      detailTab === t.id
                        ? 'border-[#C81E3D] text-[#171614]'
                        : 'border-transparent text-[#66635D]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="text-xs sm:text-sm text-[#66635D] leading-7 min-h-[4.5rem] mb-5">
                {detailTab === 'desc' && <p>{product.shortDesc}</p>}
                {detailTab === 'ingredients' && (
                  <ul className="list-disc pr-4 space-y-1">
                    {product.ingredients.map((ing) => (
                      <li key={ing}>{ing}</li>
                    ))}
                  </ul>
                )}
                {detailTab === 'usage' && <p>{product.howToUse}</p>}
              </div>
            </div>

            <div className="fixed md:static bottom-0 right-0 left-0 bg-white border-t md:border-t-0 border-black/8 p-4 md:p-0 flex items-center gap-2 z-30">
              <button
                type="button"
                onClick={() => {
                  onAddToCart(product.id, activeShade.id);
                  onClose();
                }}
                className="flex-1 py-3.5 rounded-full bg-[#C81E3D] hover:bg-[#A61530] text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>افزودن به سبد خرید</span>
              </button>
              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label="افزودن به علاقه‌مندی‌ها"
                className={`w-12 h-12 rounded-full border flex items-center justify-center cursor-pointer ${
                  isWishlisted
                    ? 'bg-[#FDF2F4] border-[#C81E3D] text-[#C81E3D]'
                    : 'border-black/10 text-[#171614]'
                }`}
              >
                <Heart className="w-5 h-5" fill={isWishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const WishlistDrawer: React.FC<{
  open: boolean;
  onClose: () => void;
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onAddToCart: (productId: string, shadeId: string) => void;
}> = ({ open, onClose, wishlistIds, onToggleWishlist, onAddToCart }) => {
  if (!open) return null;
  const savedProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="علاقه‌مندی‌ها">
      <div className="fixed inset-0 bg-black/55 backdrop-blur-xs" onClick={onClose} />
      <aside className="relative z-10 w-full max-w-md bg-white h-full flex flex-col border-r border-black/8 shadow-2xl">
        <div className="px-5 py-4 border-b border-black/6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-[#C81E3D]" />
            <h2 className="text-base font-black text-[#171614]">لیست علاقه‌مندی‌ها</h2>
          </div>
          <button type="button" onClick={onClose} className="p-1.5 rounded-full hover:bg-[#EFECE6] cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">
          {savedProducts.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <Heart className="w-10 h-10 text-[#CCC8C0] mx-auto" />
              <p className="text-sm font-bold text-[#171614]">محصولی ذخیره نکرده‌اید</p>
              <p className="text-xs text-[#66635D]">
                با لمس آیکون قلب روی هر محصول، آن را برای مقایسه یا خرید بعدی نگه دارید.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {savedProducts.map((product) => (
                <div key={product.id} className="flex gap-3 pb-4 border-b border-[#F2F0EB]">
                  <div className="w-20 h-20 rounded-2xl bg-[#EFECE6] shrink-0 overflow-hidden">
                    <ProductVisual
                      image={product.image}
                      shadeHex={product.shades[0].hex}
                      alt={product.name}
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-bold text-[#171614] truncate">{product.name}</p>
                      <p className="text-xs font-extrabold text-[#C81E3D] mt-1 tabular-nums">
                        {formatToman(product.price)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        type="button"
                        onClick={() => onAddToCart(product.id, product.shades[0].id)}
                        className="px-3.5 py-1.5 rounded-full bg-[#171614] hover:bg-[#C81E3D] text-white text-[11px] font-bold cursor-pointer"
                      >
                        افزودن به سبد
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleWishlist(product.id)}
                        className="px-3 py-1.5 rounded-full border border-black/10 text-[11px] text-[#66635D] cursor-pointer"
                      >
                        حذف
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};

export const AccountModal: React.FC<{ open: boolean; onClose: () => void; onShowToast: (m: string) => void }> = ({
  open,
  onClose,
  onShowToast,
}) => {
  const [phone, setPhone] = useState('');
  const [sent, setSent] = useState(false);
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="bg-white rounded-3xl max-w-md w-full border border-black/8 p-6 relative">
        <button type="button" onClick={onClose} className="absolute top-4 left-4 p-1.5 rounded-full hover:bg-[#EFECE6] cursor-pointer">
          <X className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-10 h-10 rounded-full bg-[#EFECE6] flex items-center justify-center">
            <User className="w-5 h-5 text-[#171614]" />
          </div>
          <div>
            <h3 className="text-base font-black text-[#171614]">ورود یا عضویت در آرکا بیوتی ۱</h3>
            <p className="text-xs text-[#66635D]">پیگیری سفارش‌ها و باشگاه مشتریان</p>
          </div>
        </div>
        {sent ? (
          <div className="bg-[#EEF7F2] rounded-2xl border border-[#2F6E4E]/30 p-4 text-xs text-[#171614] space-y-2">
            <p className="font-bold text-[#2F6E4E]">کد تایید به شماره {phone} ارسال شد.</p>
            <p>برای تکمیل ورود آزمایشی می‌توانید پنجره را ببندید و خرید خود را ادامه دهید.</p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!phone.trim()) return;
              setSent(true);
              onShowToast('کد تایید پیامکی ارسال شد.');
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-bold mb-1.5">شماره موبایل</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                className="w-full h-11 px-4 rounded-xl bg-[#F7F6F3] border border-black/8 focus:border-[#171614] text-sm outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[#171614] hover:bg-[#C81E3D] text-white text-xs font-bold transition-colors cursor-pointer"
            >
              ارسال کد تایید یک‌بارمصرف
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export const MobileBottomNav: React.FC<{
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onFocusSearch: () => void;
}> = ({ cartCount, wishlistCount, onOpenCart, onOpenWishlist, onFocusSearch }) => {
  return (
    <nav
      className="md:hidden fixed bottom-0 right-0 left-0 z-40 h-14 bg-white/95 backdrop-blur-md border-t border-black/8 grid grid-cols-5 items-center text-[10px] font-semibold text-[#66635D]"
      aria-label="ناوبری سریع موبایل"
    >
      <a href="#top" className="flex flex-col items-center justify-center gap-0.5 text-[#171614]">
        <Home className="w-4 h-4" />
        <span>خانه</span>
      </a>
      <a href="#catalog-grid" className="flex flex-col items-center justify-center gap-0.5">
        <Grid className="w-4 h-4" />
        <span>محصولات</span>
      </a>
      <button
        type="button"
        onClick={onFocusSearch}
        className="flex flex-col items-center justify-center gap-0.5 cursor-pointer"
      >
        <Search className="w-4 h-4" />
        <span>جستجو</span>
      </button>
      <button
        type="button"
        onClick={onOpenWishlist}
        className="relative flex flex-col items-center justify-center gap-0.5 cursor-pointer"
      >
        <Heart className="w-4 h-4" />
        <span>علاقه‌مندی</span>
        {wishlistCount > 0 && (
          <span className="absolute top-1 left-4 min-w-4 h-4 px-1 rounded-full bg-[#171614] text-white text-[9px] flex items-center justify-center tabular-nums">
            {toPersianDigits(wishlistCount)}
          </span>
        )}
      </button>
      <button
        type="button"
        onClick={onOpenCart}
        className="relative flex flex-col items-center justify-center gap-0.5 text-[#C81E3D] cursor-pointer"
      >
        <ShoppingBag className="w-4 h-4" />
        <span>سبد خرید</span>
        {cartCount > 0 && (
          <span className="absolute top-1 left-4 min-w-4 h-4 px-1 rounded-full bg-[#C81E3D] text-white text-[9px] flex items-center justify-center tabular-nums">
            {toPersianDigits(cartCount)}
          </span>
        )}
      </button>
    </nav>
  );
};

export const BackToTopButton: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="بازگشت به بالای صفحه"
      className="fixed bottom-18 md:bottom-6 left-4 sm:left-6 z-40 w-11 h-11 rounded-full bg-[#171614] hover:bg-[#C81E3D] text-white shadow-lg flex items-center justify-center transition-colors cursor-pointer"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
};
