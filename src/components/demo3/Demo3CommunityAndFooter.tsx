import React, { useState } from 'react';
import { Check, ChevronLeft, Instagram, Mail, Phone, Send, X } from 'lucide-react';
import { D3_JOURNAL } from '../../data/demo3Data';
import { JournalArticle, Product } from '../../types/store';

interface Demo3CommunityAndFooterProps {
  onSelectBrandFilter: (brandId: string) => void;
  onSelectConcernFilter: () => void;
  onQuickViewProduct: (product: Product, shadeId: string) => void;
  onShowToast: (msg: string) => void;
}

export const Demo3CommunityAndFooter: React.FC<Demo3CommunityAndFooterProps> = ({
  onShowToast,
}) => {
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(null);
  const [newsletterInput, setNewsletterInput] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterInput.trim()) return;
    setNewsletterInput('');
    onShowToast('کد تخفیف ۱۵٪ «ARKA3» برای شما ثبت و فعال شد.');
  };

  return (
    <div className="space-y-12 pt-4">
      {/* 1. 4-Column «مجله زیبایی آرکا بیوتی ۳» */}
      <section id="d3-journal" className="max-w-[1400px] mx-auto px-4 sm:px-6 space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-6 rounded-full bg-[#B8156B]" />
            <h2 className="d3-display text-lg sm:text-xl font-bold text-[#1E141B]">
              مجله زیبایی آرکا بیوتی ۳
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setActiveArticle(D3_JOURNAL[0])}
            className="px-4 py-1.5 rounded-full bg-[#B8156B] hover:bg-[#961057] text-white text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
          >
            <span>مشاهده بیشتر</span>
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {D3_JOURNAL.slice(0, 4).map((article) => {
            const parts = article.date.split(' ');
            const dayNum = parts[0] || '۱۷';
            const monthYear = parts.slice(1).join(' ') || 'خرداد';
            return (
              <article
                key={article.id}
                className="d3-glass-tile rounded-[22px] overflow-hidden flex flex-col justify-between group"
              >
                <button
                  type="button"
                  onClick={() => setActiveArticle(article)}
                  className="aspect-[16/10] w-full overflow-hidden block cursor-pointer"
                >
                  <img
                    src={article.image}
                    alt={article.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </button>

                <div className="p-4 flex items-start gap-3">
                  <div className="w-11 h-12 rounded-xl bg-[#FDF2F8] border border-rose-200/80 flex flex-col items-center justify-center shrink-0 text-center">
                    <span className="text-sm font-bold text-[#B8156B] leading-none">{dayNum}</span>
                    <span className="text-[9px] text-[#64505D] mt-1 truncate max-w-[38px]">
                      {monthYear}
                    </span>
                  </div>
                  <h3 className="text-xs sm:text-sm font-bold text-[#1E141B] leading-6 line-clamp-2 text-right">
                    <button
                      type="button"
                      onClick={() => setActiveArticle(article)}
                      className="text-right hover:text-[#B8156B] transition-colors cursor-pointer"
                    >
                      {article.title}
                    </button>
                  </h3>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 2. Clean Subtle-Glass Footer matching Screenshot 3296 */}
      <footer id="d3-footer" className="bg-white/90 backdrop-blur-md border-t border-rose-200/60 text-[#1E141B]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Right 5 Cols: About Store & Pure Wordmark (NO circle logo icon) */}
          <div className="md:col-span-5 space-y-3">
            <p className="d3-display text-2xl font-bold text-[#B8156B]">آرکا بیوتی ۳</p>
            <h3 className="text-xs font-bold text-[#1E141B]">
              خرید لوازم آرایشی و بهداشتی از فروشگاه اینترنتی آرکا بیوتی ۳
            </h3>
            <p className="text-xs text-[#64505D] leading-7">
              فروشگاه اینترنتی آرکا بیوتی ۳ عرضه‌کننده تخصصی سرم‌های پوست شیشه‌ای، روغن لب پپتایدی و مراقبت پوست اصل با بچ‌کد معتبر و ارسال سریع به سراسر ایران است.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-[#1E141B]">
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Phone className="w-3.5 h-3.5 text-[#B8156B]" />
                <span dir="ltr">۰۲۱-۲۲۶۵۴۹۱۰</span>
              </span>
              <span className="inline-flex items-center gap-1.5 font-latin-glass">
                <Mail className="w-3.5 h-3.5 text-[#B8156B]" />
                <span>info@arkabeauty3.ir</span>
              </span>
            </div>
            <div className="flex items-center gap-2 pt-1">
              <span className="w-8 h-8 rounded-lg bg-[#FDF2F8] border border-rose-200 flex items-center justify-center text-[#B8156B]">
                <Instagram className="w-4 h-4" />
              </span>
              <span className="w-8 h-8 rounded-lg bg-[#FDF2F8] border border-rose-200 flex items-center justify-center text-[#B8156B]">
                <Send className="w-4 h-4" />
              </span>
            </div>
          </div>

          {/* Center 3 Cols: Customer Guide Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-bold text-[#1E141B]">راهنمای مشتریان</h3>
            <ul className="space-y-2 text-xs text-[#64505D]">
              <li>
                <a href="#d3-top" className="hover:text-[#B8156B] transition-colors">
                  تماس با ما
                </a>
              </li>
              <li>
                <a href="#d3-catalog" className="hover:text-[#B8156B] transition-colors">
                  درباره فروشگاه آرکا بیوتی ۳
                </a>
              </li>
              <li>
                <a href="#d3-daily-off" className="hover:text-[#B8156B] transition-colors">
                  پیشنهادها و حراج روزانه
                </a>
              </li>
              <li>
                <a href="#d3-journal" className="hover:text-[#B8156B] transition-colors">
                  رویه‌های ارسال سفارش
                </a>
              </li>
              <li>
                <a href="#d3-catalog" className="hover:text-[#B8156B] transition-colors">
                  ضمانت اصالت و بازگشت
                </a>
              </li>
            </ul>
          </div>

          {/* Left 4 Cols: SMS/Newsletter + Trust Seals matching 3296 */}
          <div className="md:col-span-4 space-y-5">
            <div className="space-y-2.5">
              <p className="text-xs font-bold text-[#1E141B]">
                از تخفیف‌ها و جدیدترین‌های آرکا بیوتی ۳ باخبر شوید!
              </p>
              <form onSubmit={handleSubscribe} className="flex items-center gap-2">
                <input
                  type="text"
                  required
                  value={newsletterInput}
                  onChange={(e) => setNewsletterInput(e.target.value)}
                  placeholder="شماره تلفن یا ایمیل..."
                  className="flex-1 h-10 rounded-xl bg-[#F4F2F5] border border-rose-200/70 px-3.5 text-xs text-[#1E141B] outline-none focus:border-[#B8156B] min-w-0"
                />
                <button
                  type="submit"
                  aria-label="ثبت در خبرنامه"
                  className="w-10 h-10 rounded-xl bg-[#B8156B] hover:bg-[#961057] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                </button>
              </form>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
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
                  className="rounded-xl bg-[#FDF9FB] border border-rose-200/70 p-2 flex flex-col items-center justify-center text-center gap-1"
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
                  <span className="text-[10px] font-bold text-[#1E141B]">{seal.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-[var(--d3-plum)] text-white/90 text-[11px] py-3 px-4">
          <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-right">
            <p>تمامی حقوق مادی و معنوی این فروشگاه متعلق به آرکا بیوتی ۳ است · © ۱۴۰۵</p>
            <p>تحویل سریع به تهران و سراسر ایران</p>
          </div>
        </div>
      </footer>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeArticle.title}
        >
          <div className="bg-white rounded-3xl border border-rose-200/80 max-w-xl w-full p-6 sm:p-8 space-y-4 max-h-[85vh] overflow-y-auto shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#B8156B]">{activeArticle.category}</p>
                <h3 className="d3-display text-xl font-bold text-[#1E141B] mt-1">
                  {activeArticle.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="بستن مقاله"
                className="w-9 h-9 rounded-xl bg-rose-50 flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <img
              src={activeArticle.image}
              alt={activeArticle.title}
              referrerPolicy="no-referrer"
              className="w-full h-52 object-cover rounded-2xl"
            />
            <div className="space-y-3 text-xs sm:text-sm text-[#1E141B] leading-8">
              {activeArticle.fullText.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
