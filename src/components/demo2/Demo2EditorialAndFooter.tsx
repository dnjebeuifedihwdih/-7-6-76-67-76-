import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronDown, ChevronLeft, Headphones, Instagram, Send, X } from 'lucide-react';
import { D2_FAQS, D2_JOURNAL } from '../../data/demo2Data';
import { JournalArticle, Product } from '../../types/store';

interface Demo2EditorialAndFooterProps {
  onAddBundleToCart: (productIds: string[]) => void;
  onQuickViewProduct: (product: Product, shadeId: string) => void;
  onShowToast: (msg: string) => void;
}

export const Demo2EditorialAndFooter: React.FC<Demo2EditorialAndFooterProps> = ({
  onShowToast,
}) => {
  const [selectedArticle, setSelectedArticle] = useState<JournalArticle | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string>(D2_FAQS[0].id);
  const [newsletterInput, setNewsletterInput] = useState('');
  const [seoExpanded, setSeoExpanded] = useState(false);
  const reduced = useReducedMotion();

  const revealMotion = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.08 },
        transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
      };

  return (
    <div className="space-y-14 pt-6 pb-8">
      {/* 1. «خواندنی‌ها» 4-Column Beauty Journal Grid matching Screenshot 7204 */}
      <motion.section
        id="d2-editorial"
        {...revealMotion}
        className="max-w-[1400px] mx-auto px-4 sm:px-6 space-y-5"
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-6 rounded-full bg-[var(--d2-accent)]" />
            <h2 className="d2-display text-lg sm:text-xl font-bold text-[var(--d2-ink)]">
              خواندنی‌ها
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setSelectedArticle(D2_JOURNAL[0])}
            className="px-3.5 py-1.5 rounded-full bg-[var(--d2-surface)] border border-[var(--d2-border)] text-xs font-semibold text-[var(--d2-accent)] inline-flex items-center gap-1 cursor-pointer"
          >
            <span>مطالب بیشتر در مجله</span>
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {D2_JOURNAL.slice(0, 4).map((art) => (
            <article
              key={art.id}
              className="rounded-[22px] bg-[var(--d2-surface)] border border-[var(--d2-border)] overflow-hidden flex flex-col justify-between shadow-xs hover:border-[var(--d2-accent)] transition-colors"
            >
              <button
                type="button"
                onClick={() => setSelectedArticle(art)}
                className="aspect-[16/10] w-full overflow-hidden block cursor-pointer"
              >
                <img
                  src={art.image}
                  alt={art.title}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </button>
              <div className="p-4 space-y-1.5">
                <h3 className="text-xs sm:text-sm font-semibold text-[var(--d2-ink)] leading-6 line-clamp-2">
                  <button
                    type="button"
                    onClick={() => setSelectedArticle(art)}
                    className="text-right hover:text-[var(--d2-accent)] transition-colors cursor-pointer"
                  >
                    {art.title}
                  </button>
                </h3>
                <p className="text-[11px] text-[var(--d2-ink-muted)]">{art.date}</p>
              </div>
            </article>
          ))}
        </div>
      </motion.section>

      {/* 2. Concise Interactive FAQ Strip («سوالی دارید؟») */}
      <motion.section
        id="d2-faq"
        {...revealMotion}
        className="max-w-[1400px] mx-auto px-4 sm:px-6 space-y-4"
      >
        <div className="flex items-center gap-2.5">
          <span className="w-1.5 h-6 rounded-full bg-[var(--d2-accent)]" />
          <h2 className="d2-display text-lg sm:text-xl font-bold text-[var(--d2-ink)]">
            سوالی دارید؟
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {D2_FAQS.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-[22px] bg-[var(--d2-surface)] border border-[var(--d2-border)] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                  className="w-full p-4 text-right flex items-center justify-between gap-2 cursor-pointer"
                >
                  <span className="text-xs sm:text-sm font-semibold text-[var(--d2-ink)]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[var(--d2-accent)] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="px-4 pb-4 text-xs text-[var(--d2-ink-sub)] leading-6 border-t border-[var(--d2-border)] pt-2.5">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </motion.section>

      {/* 3. Floating Rounded White Footer («فوتر گرد») matching Screenshot 7204 */}
      <motion.footer {...revealMotion} className="max-w-[1400px] mx-auto px-4 sm:px-6 pb-20 md:pb-6">
        <div className="rounded-[34px] bg-[var(--d2-surface)] border border-[var(--d2-border)] overflow-hidden shadow-[var(--d2-shadow)]">
          <div className="p-6 sm:p-10 space-y-8">
            {/* Top Brand + Phone Pill Bar matching 7204 */}
            <div className="rounded-3xl bg-[var(--d2-surface-2)] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="d2-display text-xl sm:text-2xl font-bold text-[var(--d2-accent)]">
                  آرکا بیوتی ۲
                </p>
                <p className="text-xs text-[var(--d2-ink-sub)] mt-0.5">
                  جایی که زیبایی و سلامت پوست به هم می‌رسند.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 text-xs text-[var(--d2-ink-sub)]">
                  <Headphones className="w-4 h-4 text-[var(--d2-accent)]" />
                  <span>روزهای کاری شنبه تا پنجشنبه تماس با پشتیبانی</span>
                </span>
                <span
                  className="px-4 py-2 rounded-full bg-[var(--d2-accent)] text-white text-xs font-bold tabular-nums"
                  dir="ltr"
                >
                  ۹۰۰۰۰۵۰۲
                </span>
              </div>
            </div>

            {/* Links + Social + Newsletter */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-3 space-y-2.5">
                <h3 className="text-xs font-bold text-[var(--d2-ink)]">با آرکا بیوتی ۲</h3>
                <ul className="space-y-2 text-xs text-[var(--d2-ink-sub)]">
                  <li>
                    <a href="#d2-editorial" className="hover:text-[var(--d2-accent)]">
                      مجله زیبایی
                    </a>
                  </li>
                  <li>
                    <a href="#d2-collection" className="hover:text-[var(--d2-accent)]">
                      تماس با پشتیبانی
                    </a>
                  </li>
                  <li>
                    <a href="#d2-brands" className="hover:text-[var(--d2-accent)]">
                      درباره آرکا بیوتی ۲
                    </a>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-3 space-y-2.5">
                <h3 className="text-xs font-bold text-[var(--d2-ink)]">خدمات مشتریان</h3>
                <ul className="space-y-2 text-xs text-[var(--d2-ink-sub)]">
                  <li>
                    <a href="#d2-faq" className="hover:text-[var(--d2-accent)]">
                      سوالات متداول
                    </a>
                  </li>
                  <li>
                    <a href="#d2-top" className="hover:text-[var(--d2-accent)]">
                      قوانین و مقررات
                    </a>
                  </li>
                  <li>
                    <a href="#d2-top" className="hover:text-[var(--d2-accent)]">
                      حریم خصوصی
                    </a>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-3 space-y-2.5">
                <h3 className="text-xs font-bold text-[var(--d2-ink)]">راهنمای خرید</h3>
                <ul className="space-y-2 text-xs text-[var(--d2-ink-sub)]">
                  <li>
                    <a href="#d2-top" className="hover:text-[var(--d2-accent)]">
                      رویه‌های ارسال سریع
                    </a>
                  </li>
                  <li>
                    <a href="#d2-top" className="hover:text-[var(--d2-accent)]">
                      شرایط مرجوعی ۷ روزه
                    </a>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-3 space-y-3">
                <h3 className="text-xs font-bold text-[var(--d2-ink)]">همراه ما باشید</h3>
                <div className="flex items-center gap-2">
                  <span className="w-9 h-9 rounded-xl bg-[var(--d2-surface-2)] border border-[var(--d2-border)] flex items-center justify-center text-[var(--d2-accent)]">
                    <Instagram className="w-4 h-4" />
                  </span>
                  <span className="w-9 h-9 rounded-xl bg-[var(--d2-surface-2)] border border-[var(--d2-border)] flex items-center justify-center text-[var(--d2-accent)]">
                    <Send className="w-4 h-4" />
                  </span>
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newsletterInput.trim()) return;
                    setNewsletterInput('');
                    onShowToast('کد تخفیف GIFT300 به ایمیل/شماره شما ارسال شد.');
                  }}
                  className="flex items-center rounded-full bg-[var(--d2-surface-2)] border border-[var(--d2-border)] p-1"
                >
                  <input
                    type="text"
                    value={newsletterInput}
                    onChange={(e) => setNewsletterInput(e.target.value)}
                    placeholder="ایمیل یا شماره..."
                    className="flex-1 bg-transparent px-3 text-[11px] text-[var(--d2-ink)] outline-none min-w-0"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-1.5 rounded-full bg-[var(--d2-accent)] text-white text-[11px] font-semibold cursor-pointer"
                  >
                    ثبت
                  </button>
                </form>
              </div>
            </div>

            {/* Bottom About Text + Real eNAMAD/ZarinPlus/Zibal Trust Seals */}
            <div className="pt-6 border-t border-[var(--d2-border)] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-1.5 max-w-2xl">
                <h4 className="text-xs font-bold text-[var(--d2-ink)]">
                  خرید آنلاین لوازم آرایشی و بهداشتی از فروشگاه اینترنتی آرکا بیوتی ۲
                </h4>
                <p className="text-[11px] text-[var(--d2-ink-muted)] leading-6">
                  فروشگاه اینترنتی آرکا بیوتی ۲ با ارائه مجموعه کاملی از لوازم آرایشی، مراقبت پوست، عطر و محصولات وگان ایرانی با تضمین اصالت کالا و قیمت مناسب همراه انتخاب بهترین‌هاست.
                  {seoExpanded &&
                    ' تمامی سفارش‌ها در بسته‌بندی ایمن و همراه با کارت ضمانت اصالت در سریع‌ترین زمان به تهران و سراسر ایران ارسال می‌شوند.'}
                </p>
                <button
                  type="button"
                  onClick={() => setSeoExpanded((v) => !v)}
                  className="text-[11px] font-semibold text-[var(--d2-accent)] hover:underline cursor-pointer"
                >
                  {seoExpanded ? 'بستن متن' : 'نمایش بیشتر...'}
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2.5 shrink-0">
                {[
                  {
                    src: '/src/assets/images/enamad_trust_badge_1796574830764.jpg',
                    label: 'اینماد',
                  },
                  {
                    src: '/src/assets/images/zarinplus_gateway_badge_1796574829889.jpg',
                    label: 'زرین‌پلاس',
                  },
                  {
                    src: '/src/assets/images/zibal_gateway_badge_1796574831409.jpg',
                    label: 'زیبال',
                  },
                ].map((seal) => (
                  <div
                    key={seal.label}
                    className="rounded-2xl bg-[var(--d2-surface-2)] border border-[var(--d2-border)] p-2 flex flex-col items-center justify-center text-center gap-1"
                  >
                    <div className="w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-xl bg-white p-1 overflow-hidden flex items-center justify-center shadow-xs">
                      <img
                        src={seal.src}
                        alt={seal.label}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <span className="text-[10px] font-bold text-[var(--d2-ink)]">{seal.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-[var(--d2-plum)] text-white/90 text-[11px] text-center py-3 px-4">
            استفاده از محتوای فروشگاه اینترنتی آرکا بیوتی ۲ تنها برای مقاصد غیرتجاری و با ذکر منبع مجاز است · © ۱۴۰۵
          </div>
        </div>
      </motion.footer>

      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="rounded-[28px] bg-[var(--d2-surface)] border border-[var(--d2-border)] max-w-xl w-full max-h-[85vh] overflow-y-auto shadow-2xl text-[var(--d2-ink)]">
            <div className="sticky top-0 z-10 px-6 py-4 bg-[var(--d2-glass)] backdrop-blur-md border-b border-[var(--d2-border)] flex items-center justify-between">
              <span className="text-xs font-semibold text-[var(--d2-accent)]">
                {selectedArticle.category} · {selectedArticle.date}
              </span>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="بستن مقاله"
                className="w-8 h-8 rounded-full border border-[var(--d2-border-strong)] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <img
              src={selectedArticle.image}
              alt={selectedArticle.title}
              className="w-full aspect-video object-cover"
            />
            <div className="p-6 sm:p-7 space-y-3">
              <h3 className="d2-display text-xl font-bold text-[var(--d2-ink)]">
                {selectedArticle.title}
              </h3>
              <p className="text-xs text-[var(--d2-ink-muted)]">{selectedArticle.author}</p>
              {selectedArticle.fullText.map((p, idx) => (
                <p key={idx} className="text-xs sm:text-sm text-[var(--d2-ink-sub)] leading-7">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
