import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Star,
  X,
} from 'lucide-react';
import {
  CUSTOMER_REVIEWS,
  FAQS,
  JOURNAL_ARTICLES,
  PRODUCTS,
  UGC_POSTS,
} from '../../data/demo1Data';
import { JournalArticle, Product, UgcPost } from '../../types/store';
import { formatNumberFa, formatToman, toPersianDigits } from '../../utils/formatters';

interface EditorialAndFooterSectionsProps {
  onQuickViewProduct: (product: Product, shadeId: string) => void;
  onAddToCart: (productId: string, shadeId: string) => void;
  onShowToast: (msg: string) => void;
}

export const EditorialAndFooterSections: React.FC<EditorialAndFooterSectionsProps> = ({
  onQuickViewProduct,
  onAddToCart,
  onShowToast,
}) => {
  const [selectedArticle, setSelectedArticle] = useState<JournalArticle | null>(null);
  const [selectedUgc, setSelectedUgc] = useState<UgcPost | null>(null);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);
  const [newsletterInput, setNewsletterInput] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);

  const visibleReviews = [
    CUSTOMER_REVIEWS[reviewIndex % CUSTOMER_REVIEWS.length],
    CUSTOMER_REVIEWS[(reviewIndex + 1) % CUSTOMER_REVIEWS.length],
    CUSTOMER_REVIEWS[(reviewIndex + 2) % CUSTOMER_REVIEWS.length],
  ];

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterInput.trim()) return;
    setNewsletterDone(true);
    onShowToast('کد تخفیف ۱۵٪ باشگاه مشتریان آرکا فعال شد: ARKA15');
  };

  return (
    <div className="space-y-16 pt-6">
      {/* 16. Beauty Journal / Blog */}
      <section id="beauty-journal" className="max-w-[1440px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#C81E3D] mb-1">
              <BookOpen className="w-4 h-4" />
              <span>مجله تخصصی زیبایی آرکا</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#171614]">
              راهنمای انتخاب محصول و مراقبت علمی پوست
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {JOURNAL_ARTICLES.map((article) => (
            <article
              key={article.id}
              className="bg-white rounded-2xl border border-black/6 overflow-hidden flex flex-col justify-between group"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(article)}
                  className="aspect-[4/3] w-full overflow-hidden bg-[#EFECE6] block cursor-pointer"
                >
                  <img
                    src={article.image}
                    alt={article.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </button>
                <div className="p-4">
                  <div className="flex items-center gap-2 text-[11px] text-[#66635D] mb-2">
                    <span className="font-bold text-[#C81E3D]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{toPersianDigits(article.readTimeMinutes)} دقیقه مطالعه</span>
                  </div>
                  <h3 className="text-sm font-extrabold text-[#171614] leading-snug mb-2">
                    <button
                      type="button"
                      onClick={() => setSelectedArticle(article)}
                      className="text-right hover:text-[#C81E3D] transition-colors cursor-pointer"
                    >
                      {article.title}
                    </button>
                  </h3>
                  <p className="text-xs text-[#66635D] leading-6 line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-4 pt-2 border-t border-[#F2F0EB] flex items-center justify-between text-[11px] text-[#66635D]">
                <span className="truncate">{article.author}</span>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(article)}
                  className="font-bold text-[#171614] hover:text-[#C81E3D] shrink-0 cursor-pointer"
                >
                  مطالعه مقاله
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 17. Instagram / UGC Gallery */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#C81E3D] mb-1">
              <Instagram className="w-4 h-4" />
              <span className="font-latin" dir="ltr">
                @arka.beauty
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#171614]">
              استایل واقعی مشتریان و میکاپ‌آرتیست‌ها
            </h2>
          </div>
          <p className="text-xs text-[#66635D]">
            روی هر تصویر کلیک کنید تا محصول استفاده‌شده را مستقیم به سبد اضافه کنید
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {UGC_POSTS.map((post) => (
            <button
              key={post.id}
              type="button"
              onClick={() => setSelectedUgc(post)}
              className="group relative aspect-[3/4] rounded-2xl bg-[#171614] overflow-hidden text-right cursor-pointer"
            >
              <img
                src={post.image}
                alt={post.caption}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute top-3 right-3 rounded-full bg-black/55 backdrop-blur-sm px-2.5 py-1 text-[11px] text-white font-latin" dir="ltr">
                {post.handle}
              </div>
              <div className="absolute bottom-3 right-3 left-3 text-white">
                <p className="text-xs font-medium line-clamp-2 leading-5 mb-2">
                  {post.caption}
                </p>
                <div className="flex items-center justify-between text-[11px] text-neutral-300">
                  <span className="flex items-center gap-1.5">
                    <span
                      className="w-3 h-3 rounded-full border border-white"
                      style={{ backgroundColor: post.accentHex }}
                    />
                    <span>{post.shadeName}</span>
                  </span>
                  <span className="tabular-nums">{formatNumberFa(post.likes)} پسند</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 18. Customer Reviews Slider */}
      <section className="bg-white border-y border-black/6 py-12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-[#171614]">
                دیدگاه خریداران تاییدشده
              </h2>
              <p className="text-xs sm:text-sm text-[#66635D] mt-1">
                میانگین رضایت ۴.۹ از ۵ بر اساس بیش از ۴٬۲۰۰ نظر ثبت‌شده
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setReviewIndex(
                    (prev) => (prev - 1 + CUSTOMER_REVIEWS.length) % CUSTOMER_REVIEWS.length
                  )
                }
                aria-label="نظر قبلی"
                className="w-10 h-10 rounded-full border border-black/10 hover:border-[#171614] flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setReviewIndex((prev) => (prev + 1) % CUSTOMER_REVIEWS.length)}
                aria-label="نظر بعدی"
                className="w-10 h-10 rounded-full border border-black/10 hover:border-[#171614] flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {visibleReviews.map((review) => (
              <div
                key={review.id}
                className="bg-[#F7F6F3] rounded-2xl border border-black/6 p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(review.rating)
                              ? 'fill-[#D48A29] text-[#D48A29]'
                              : 'text-[#D8D4CC]'
                          }`}
                        />
                      ))}
                    </div>
                    {review.verified && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#2F6E4E]">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>خریدار تاییدشده</span>
                      </span>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-[#171614] leading-7 mb-4">
                    «{review.comment}»
                  </p>
                </div>

                <div className="pt-3 border-t border-black/6 flex items-center justify-between gap-2 text-xs">
                  <div>
                    <p className="font-extrabold text-[#171614]">
                      {review.author} · {review.city}
                    </p>
                    <p className="text-[11px] text-[#66635D]">
                      {review.productName}
                      {review.shadeName ? ` (${review.shadeName})` : ''}
                    </p>
                  </div>
                  <span className="text-[11px] text-[#66635D] shrink-0">
                    {review.skinType}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 19. FAQ Accordion */}
      <section id="faq" className="max-w-[1440px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <h2 className="text-xl sm:text-2xl font-black text-[#171614] mb-2">
              پرسش‌های متداول مشتریان
            </h2>
            <p className="text-xs sm:text-sm text-[#66635D] leading-7 mb-4">
              پاسخ به سوالات پرتکرار درباره اصالت کالاها، شرایط ارسال به شهرستان، پرداخت در محل و تعویض محصول.
            </p>
            <div className="bg-[#FDF2F4] rounded-2xl border border-[#F2D0D7] p-4 text-xs text-[#171614]">
              <p className="font-bold mb-1">نیاز به مشاوره تخصصی پوست دارید؟</p>
              <p className="text-[#66635D] leading-6">
                کارشناسان داروساز و میکاپ آرکا همه‌روزه از ساعت ۹ تا ۲۱ در واتساپ و تلگرام پاسخگوی شما هستند.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 divide-y divide-black/6 rounded-2xl border border-black/6 bg-white overflow-hidden">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-right cursor-pointer hover:bg-[#F7F6F3]"
                  >
                    <span className="text-sm font-bold text-[#171614]">{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#66635D] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-[#66635D] leading-7">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 20. Newsletter Signup */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6">
        <div className="bg-[#EFECE6] rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <span className="text-xs font-bold text-[#C81E3D] block mb-2">
              آرکا کلاب و خبرنامه زیبایی
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-[#171614] mb-2">
              ۱۵٪ تخفیف اولین خرید و اطلاع از شارژ محصولات نایاب
            </h2>
            <p className="text-xs sm:text-sm text-[#66635D] leading-7">
              با ثبت شماره موبایل یا ایمیل، کد تخفیف فوری دریافت کنید و هر هفته راهنمای روتین متناسب با فصل بگیرید.
            </p>
          </div>

          <div className="lg:col-span-6 space-y-4">
            {newsletterDone ? (
              <div className="bg-white rounded-2xl border border-[#2F6E4E] p-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-extrabold text-[#2F6E4E]">
                    عضویت شما با موفقیت ثبت شد!
                  </p>
                  <p className="text-xs text-[#171614] mt-1">
                    کد تخفیف ۱۵ درصدی در سبد خرید قابل استفاده است:
                  </p>
                </div>
                <span className="px-3.5 py-1.5 rounded-full bg-[#171614] text-white font-latin text-xs font-bold tracking-wider">
                  ARKA15
                </span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={newsletterInput}
                  onChange={(e) => setNewsletterInput(e.target.value)}
                  placeholder="ایمیل یا شماره موبایل (مثلاً ۰۹۱۲۳۴۵۶۷۸۹)"
                  className="flex-1 h-11 px-4 rounded-full bg-white border border-black/8 focus:border-[#171614] text-sm outline-none"
                  required
                />
                <button
                  type="submit"
                  className="h-11 px-6 rounded-full bg-[#C81E3D] hover:bg-[#A61530] text-white text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer"
                >
                  دریافت کد تخفیف
                </button>
              </form>
            )}

            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="text-[#66635D]">کانال‌های ارتباط مستقیم:</span>
              <a
                href="#newsletter-tg"
                onClick={(e) => {
                  e.preventDefault();
                  onShowToast('کانال تلگرام @ArkaBeautyOfficial آماده پاسخگویی است.');
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-black/8 hover:border-[#171614] font-semibold text-[#171614]"
              >
                <Send className="w-3.5 h-3.5 text-[#229ED9]" />
                <span>کانال تلگرام</span>
              </a>
              <a
                href="#newsletter-wa"
                onClick={(e) => {
                  e.preventDefault();
                  onShowToast('مشاوره واتساپ در شماره ۰۹۱۲۸۴۰۲۲۱۱ فعال است.');
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-black/8 hover:border-[#171614] font-semibold text-[#171614]"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                <span>مشاوره واتساپ</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 21. Huge Multi-Column Footer */}
      <footer className="bg-[#171614] text-neutral-300 pt-14 pb-24 md:pb-10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/10">
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-2.5 text-white">
                <svg viewBox="0 0 36 36" className="w-9 h-9 rounded-xl" aria-hidden="true">
                  <rect width="36" height="36" rx="10" fill="#FFFFFF" />
                  <path
                    d="M18 8.5L10.5 27h3.6l1.5-4h4.8l1.5 4h3.6L18 8.5zm-1.6 11.7l1.6-4.4 1.6 4.4h-3.2z"
                    fill="#171614"
                  />
                  <circle cx="27" cy="9.5" r="2.4" fill="#C81E3D" />
                </svg>
                <span className="text-xl font-black">آرکا بیوتی ۱</span>
                <span className="text-xs font-latin tracking-[0.2em] text-neutral-400">
                  ARKA BEAUTY
                </span>
              </div>
              <p className="text-xs leading-7 text-neutral-400 max-w-sm">
                فروشگاه تخصصی آنلاین لوازم آرایشی، مراقبت پوست، مو و عطر در ایران. تمامی محصولات با تضمین اصالت، نگهداری در انبار استاندارد و ارسال سریع به سراسر کشور عرضه می‌شوند.
              </p>

              <div className="space-y-2 text-xs pt-2">
                <p className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#F4C4CC]" />
                  <span className="tabular-nums">پشتیبانی تهران: ۰۲۱-۸۸۴۵۱۲۹۰ (۹ تا ۲۱)</span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#F4C4CC]" />
                  <span className="font-latin">care@arkabeauty.ir</span>
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#F4C4CC]" />
                  <span>تهران، خیابان ولیعصر، برج فناوری آرکا، طبقه ۴</span>
                </p>
                <p className="flex items-center gap-2">
                  <Instagram className="w-4 h-4 text-[#F4C4CC]" />
                  <span className="font-latin" dir="ltr">
                    @arka.beauty
                  </span>
                </p>
              </div>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-xs font-extrabold text-white mb-4">دسته‌بندی محصولات</h3>
              <ul className="space-y-2.5 text-xs">
                {['آرایش لب', 'آرایش چشم', 'آرایش صورت', 'مراقبت پوست', 'مراقبت مو', 'عطر و ادکلن', 'ابزار آرایش'].map(
                  (item) => (
                    <li key={item}>
                      <a href="#catalog-grid" className="hover:text-white transition-colors">
                        {item}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-xs font-extrabold text-white mb-4">خدمات مشتریان</h3>
              <ul className="space-y-2.5 text-xs">
                {[
                  'پیگیری سفارش',
                  'رویه بازگشت ۷ روزه',
                  'استودیو بافت و رنگ',
                  'شرایط ارسال رایگان',
                  'پرداخت در محل',
                  'سوالات متداول',
                ].map((item) => (
                  <li key={item}>
                    <a href="#faq" className="hover:text-white transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-4 space-y-4">
              <h3 className="text-xs font-extrabold text-white">
                نمادهای اعتماد و درگاه‌های پرداخت
              </h3>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  {
                    src: '/src/assets/images/enamad_trust_badge_1796574830764.jpg',
                    title: 'اینماد',
                    sub: 'نماد اعتماد الکترونیکی',
                  },
                  {
                    src: '/src/assets/images/zarinplus_gateway_badge_1796574829889.jpg',
                    title: 'زرین‌پلاس',
                    sub: 'درگاه پرداخت امن',
                  },
                  {
                    src: '/src/assets/images/zibal_gateway_badge_1796574831409.jpg',
                    title: 'زیبال',
                    sub: 'پرداخت آنلاین هوشمند',
                  },
                ].map((badge) => (
                  <div
                    key={badge.title}
                    className="bg-white/6 rounded-2xl border border-white/12 p-2.5 text-center flex flex-col items-center justify-center gap-1.5"
                  >
                    <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-xl bg-white p-1 overflow-hidden flex items-center justify-center shadow-xs">
                      <img
                        src={badge.src}
                        alt={badge.title}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <span className="text-[11px] font-bold text-white">{badge.title}</span>
                    <span className="text-[9px] text-neutral-400 leading-tight">{badge.sub}</span>
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-neutral-400 leading-6">
                امکان تسویه با کلیه کارت‌های عضو شتاب و پرداخت نقدی/کارت‌خوان هنگام تحویل در شهرهای منتخب.
              </p>
            </div>
          </div>

          <div className="pt-8 space-y-4 text-xs text-neutral-400 leading-7">
            <p>
              <strong className="text-neutral-200">فروشگاه اینترنتی لوازم آرایشی آرکا بیوتی ۱:</strong>{' '}
              اگر به دنبال خرید مطمئن کرم‌پودر سبک، رژلب مات بدون سرب، سرم‌های روشن‌کننده ویتامین C، ضدآفتاب‌های بی‌رنگ و عطرهای ماندگار با ترکیبات بومی ایران هستید، آرکا با گردآوری برندهای معتبر و ارائه تصاویر واقعی بافت محصولات، خرید آنلاین محصولات زیبایی را سریع، شفاف و تضمین‌شده کرده است.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-white/10 text-[11px]">
              <p>© ۱۴۰۵ کلیه حقوق مادی و معنوی متعلق به فروشگاه آنلاین آرکا بیوتی ۱ است.</p>
              <p>ارسال به تمام استان‌های ایران · تهران، مشهد، اصفهان، شیراز، تبریز و ۳۱ مرکز استان</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedArticle.title}
        >
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[88vh] overflow-y-auto border border-black/8">
            <div className="sticky top-0 bg-white border-b border-black/6 px-5 py-3.5 flex items-center justify-between">
              <span className="text-xs font-bold text-[#C81E3D]">
                {selectedArticle.category}
              </span>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="بستن مقاله"
                className="p-1.5 rounded-full hover:bg-[#EFECE6] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-[16/9] w-full bg-[#EFECE6] overflow-hidden">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 space-y-4">
              <h3 className="text-xl font-black text-[#171614] leading-snug">
                {selectedArticle.title}
              </h3>
              <p className="text-xs text-[#66635D]">
                {selectedArticle.author} · {selectedArticle.date} ·{' '}
                {toPersianDigits(selectedArticle.readTimeMinutes)} دقیقه مطالعه
              </p>
              <div className="space-y-3 text-sm text-[#171614] leading-8">
                {selectedArticle.fullText.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* UGC Shop-the-Look Modal */}
      {selectedUgc && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="خرید محصول این استایل"
        >
          {(() => {
            const linkedProduct =
              PRODUCTS.find((p) => p.id === selectedUgc.productId) || PRODUCTS[0];
            const linkedShade =
              linkedProduct.shades.find((s) => s.name === selectedUgc.shadeName) ||
              linkedProduct.shades[0];
            return (
              <div className="bg-white rounded-3xl max-w-lg w-full border border-black/8 overflow-hidden">
                <div className="px-5 py-3.5 border-b border-black/6 flex items-center justify-between">
                  <span className="text-xs font-bold font-latin" dir="ltr">
                    {selectedUgc.handle}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedUgc(null)}
                    aria-label="بستن"
                    className="p-1.5 rounded-full hover:bg-[#EFECE6] cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="aspect-[16/10] w-full bg-[#EFECE6] overflow-hidden">
                  <img
                    src={selectedUgc.image}
                    alt={selectedUgc.caption}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 space-y-4">
                  <p className="text-sm text-[#171614] leading-7">«{selectedUgc.caption}»</p>
                  <div className="bg-[#F7F6F3] rounded-2xl border border-black/6 p-4 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] text-[#66635D]">{linkedProduct.brand}</p>
                      <p className="text-sm font-bold text-[#171614]">{linkedProduct.name}</p>
                      <p className="text-xs text-[#C81E3D] mt-0.5">
                        رنگ استفاده‌شده: {linkedShade.name}
                      </p>
                    </div>
                    <span className="text-sm font-black text-[#171614] tabular-nums">
                      {formatToman(linkedProduct.price)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onAddToCart(linkedProduct.id, linkedShade.id);
                        setSelectedUgc(null);
                      }}
                      className="flex-1 py-3 rounded-full bg-[#C81E3D] hover:bg-[#A61530] text-white text-xs font-bold cursor-pointer"
                    >
                      افزودن همین رنگ به سبد
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedUgc(null);
                        onQuickViewProduct(linkedProduct, linkedShade.id);
                      }}
                      className="px-4 py-3 rounded-full border border-black/10 hover:border-[#171614] text-xs font-bold cursor-pointer"
                    >
                      مشاهده محصول
                    </button>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
};
