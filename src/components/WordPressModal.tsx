import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  Database,
  Download,
  FileText,
  Layers,
  Package,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import type { DemoId } from './DemoSwitcher';

interface WordPressModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeDemo: DemoId;
}

type ModalTab = 'download' | 'pages';
type StandardPageKey = 'about' | 'contact' | 'faq' | 'shipping' | 'terms' | 'track-order';

const DEMO_NAMES: Record<DemoId, { title: string; db: string; accent: string }> = {
  1: { title: 'آرکا بیوتی ۱', db: 'wp_arka_demo1_records', accent: '#C81E3D' },
  2: { title: 'آرکا بیوتی ۲', db: 'wp_arka_demo2_records', accent: '#E11D6C' },
  3: { title: 'آرکا بیوتی ۳', db: 'wp_arka_demo3_records', accent: '#B8156B' },
};

const WIDGET_GROUPS: { category: string; count: string; items: string[] }[] = [
  {
    category: 'هدر و ناوبری (۱۰ المان)',
    count: '۱۰',
    items: [
      'هدر کامل آرکا استادیو (۳ سبک دمو)',
      'نوار اطلاعیه بالای هدر',
      'لوگو و تایپوگرافی برند (حالت متنی دمو ۳)',
      'جستجوی زنده ایجکس ووکامرس',
      'فهرست منوی ناوبری افقی',
      'دکمه سبد خرید با شمارنده زنده',
      'دکمه ورود و حساب کاربری',
      'دکمه علاقه‌مندی‌ها',
      'سوئیچ تم روشن/تیره (دمو ۲)',
      'تراشه شماره تماس پشتیبانی',
    ],
  },
  {
    category: 'هیرو، استوری و بنرها (۱۳ المان)',
    count: '۱۳',
    items: [
      'گروه استوری‌های روز با پخش لمسی',
      'تک‌استوری با حلقه گرادیانت',
      'اسلایدر هیرو دوگانه و اسپلیت',
      'کارت اصلی هیرو (متن و تصویر)',
      'بنرهای جانبی رنگی پاستلی',
      'بنر کد تخفیف کپی با یک کلیک',
      'دسته‌بندی تصویری ۷ ستونه',
      'نوار ۴ ستونه ضمانت اصالت',
      'آیکون‌های دسترسی سریع ۶ تایی',
      'بنر دوقلوی سلامت پوست و مو',
      'بنر عریض عطر میانه صفحه',
      'تایمر شمارش معکوس فروش ویژه',
      'نوار شناور CTA و دکمه بازگشت به بالا',
    ],
  },
  {
    category: 'فروشگاه و ووکامرس (۱۳ المان)',
    count: '۱۳',
    items: [
      'باکس پیشنهاد آف صورتی و حراج روزانه',
      'گرید و اسلایدر محصولات ووکامرس',
      'تک‌محصول ویژه و منتخب',
      'پکیج روتین کامل (افزودن یکجا)',
      'آیتم تکی گام روتین پوست',
      'ویترین ۴ ستونه کج و استودیویی',
      'تک‌کارت کج قابل تنظیم زاویه',
      'محبوب‌ترین برندهای فروشگاه',
      'ویترین اختصاصی محصولات یک برند',
      'فیلتر دغدغه پوست و مو',
      'استودیو بافت و سواتچ واقعی',
      'نوار ابزار مرتب‌سازی و فیلتر',
      'سطوح باشگاه مشتریان VIP',
    ],
  },
  {
    category: 'برگه‌ها، مجله و فوتر (۱۴ المان)',
    count: '۱۴',
    items: [
      'فوتر کامل + نماد اعتماد واقعی',
      'نوار مجزای اینماد، زرین‌پلاس و زیبال',
      'معرفی ترکیبات گیاهی (زعفران و رز)',
      'مجله زیبایی و شبکه‌بندی مقالات',
      'مقاله شاخص تمام‌عرض مجله',
      'سوالات متداول کشویی (FAQ)',
      'نظرات مشتریان و گالری اینستاگرام',
      'کارت تکی نظر مشتری ستاره‌دار',
      'هدر استاندارد برگه‌ها',
      'کارت‌های آمار و افتخارات فروشگاه',
      'فرم تماس مستقیم (AJAX)',
      'باکس رهگیری زنده سفارش ووکامرس',
      'فرم عضویت در خبرنامه و تخفیف',
      'ستون لینک‌ها و قوانین فوتر',
    ],
  },
];

const STANDARD_PAGES: { key: StandardPageKey; label: string }[] = [
  { key: 'about', label: 'درباره ما' },
  { key: 'contact', label: 'تماس با ما' },
  { key: 'faq', label: 'سوالات متداول' },
  { key: 'shipping', label: 'ارسال و مرجوعی' },
  { key: 'terms', label: 'قوانین و حریم خصوصی' },
  { key: 'track-order', label: 'پیگیری سفارش' },
];

const FAQ_SAMPLES = [
  {
    q: 'آیا تمامی محصولات دارای ضمانت اصالت و بچ‌کد معتبر هستند؟',
    a: 'بله، تمامی کالاهای عرضه‌شده در آرکا بیوتی همراه با فاکتور رسمی، بچ‌کد قابل استعلام و ضمانت ۷ روزه بازگشت وجه ارسال می‌شوند.',
  },
  {
    q: 'زمان ارسال سفارش‌ها در تهران و شهرستان چقدر است؟',
    a: 'سفارش‌های تهران با پیک اختصاصی طی ۲ تا ۴ ساعت و سفارش‌های شهرستان با پست پیشتاز و تیپاکس طی ۲ تا ۳ روز کاری تحویل می‌شوند.',
  },
  {
    q: 'چگونه از دیتابیس جداگانه ۳ دمو در پیشخوان وردپرس استفاده کنم؟',
    a: 'پس از فعالسازی قالب، از منوی «آرکا استادیو» دمو ۱، ۲ یا ۳ را نصب یا سوئیچ کنید؛ محصولات، صفحات و هدر/فوتر هر دمو در جدول SQL اختصاصی خود نگهداری می‌شوند.',
  },
];

export const WordPressModal: React.FC<WordPressModalProps> = ({ isOpen, onClose, activeDemo }) => {
  const [tab, setTab] = useState<ModalTab>('download');
  const [pageKey, setPageKey] = useState<StandardPageKey>('about');
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [contactSent, setContactSent] = useState<boolean>(false);
  const [trackOrderNo, setTrackOrderNo] = useState<string>('');
  const [trackResult, setTrackResult] = useState<string>('');

  if (!isOpen) return null;

  const demoMeta = DEMO_NAMES[activeDemo];

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="دانلود قالب وردپرس آرکا بیوتی و برگه‌های استاندارد"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white text-[#171614] w-full max-w-4xl max-h-[90vh] rounded-3xl shadow-2xl border border-black/10 overflow-hidden flex flex-col">
        {/* Top Header */}
        <div className="px-5 sm:px-7 py-4 border-b border-black/10 flex flex-wrap items-center justify-between gap-3 bg-[#FAF9F7]">
          <div className="flex items-center gap-3">
            <span
              className="w-10 h-10 rounded-2xl text-white flex items-center justify-center shrink-0"
              style={{ backgroundColor: demoMeta.accent }}
            >
              <Package className="w-5 h-5" />
            </span>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-[#171614] m-0">
                پکیج کامل قالب وردپرس آرکا استادیو (نسخه ۳.۰.۰)
              </h2>
              <p className="text-xs text-neutral-600 m-0">
                سازگار با Elementor، WooCommerce و همه افزونه‌های استاندارد · دموی فعال: {demoMeta.title}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full border border-black/10 bg-white hover:bg-neutral-100 flex items-center justify-center cursor-pointer"
            aria-label="بستن"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="px-5 sm:px-7 py-2.5 border-b border-black/10 flex items-center gap-2 bg-white">
          <button
            type="button"
            onClick={() => setTab('download')}
            className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
              tab === 'download'
                ? 'text-white'
                : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
            }`}
            style={tab === 'download' ? { backgroundColor: demoMeta.accent } : undefined}
          >
            <Download className="w-3.5 h-3.5" />
            <span>دانلود قالب (.zip) و جزئیات فنی</span>
          </button>

          <button
            type="button"
            onClick={() => setTab('pages')}
            className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
              tab === 'pages'
                ? 'text-white'
                : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
            }`}
            style={tab === 'pages' ? { backgroundColor: demoMeta.accent } : undefined}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>پیش‌نمایش برگه‌های استاندارد ({demoMeta.title})</span>
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-7 overflow-y-auto flex-1 space-y-6">
          {tab === 'download' ? (
            <>
              {/* Download CTA Box */}
              <div className="rounded-2xl border border-black/10 bg-gradient-to-l from-[#FFF1F6] via-white to-[#FAF9F7] p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold" style={{ color: demoMeta.accent }}>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>فایل نصبی استاندارد وردپرس (نمایش ← پوسته‌ها ← بارگذاری پوسته)</span>
                  </div>
                  <h3 className="text-lg font-black text-[#171614] m-0">
                    دانلود فایل arka-beauty-theme.zip (شامل هر ۳ دمو و ۳۵ تصویر واقعی)
                  </h3>
                  <p className="text-xs text-neutral-600 leading-relaxed m-0">
                    پس از نصب قالب در پیشخوان وردپرس وارد بخش «آرکا استادیو» شوید و تنها با <strong>یک کلیک روی دکمه واحد هر دمو</strong>، محصولات ووکامرس، ۹ برگه، هدر و فوتر المنتور و منوها به‌صورت خودکار نصب و فعال می‌شوند.
                  </p>
                </div>

                <a
                  href="/downloads/arka-beauty-theme.zip"
                  download="arka-beauty-theme.zip"
                  className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-white text-sm font-extrabold shadow-md hover:opacity-95 transition-opacity no-underline"
                  style={{ backgroundColor: demoMeta.accent }}
                >
                  <Download className="w-4 h-4" />
                  <span>دانلود مستقیم قالب (۲۳.۵ MB)</span>
                </a>
              </div>

              {/* 3 Architecture Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-2xl border border-black/10 p-4 bg-white">
                  <div className="flex items-center gap-2 font-extrabold text-sm mb-2">
                    <Database className="w-4 h-4" style={{ color: demoMeta.accent }} />
                    <span>نصب یک‌کلیکی و دیتابیس ایزوله</span>
                  </div>
                  <p className="text-xs text-neutral-600 leading-relaxed m-0">
                    هر دمو دارای یک دکمه نصب و فعالسازی یکپارچه و جدول SQL اختصاصی (<code dir="ltr">wp_arka_demo1/2/3_records</code>) است تا محصولات، منوها و برگه‌ها بدون تداخل نصب شوند.
                  </p>
                </div>

                <div className="rounded-2xl border border-black/10 p-4 bg-white">
                  <div className="flex items-center gap-2 font-extrabold text-sm mb-2">
                    <Layers className="w-4 h-4" style={{ color: demoMeta.accent }} />
                    <span>ویرایش با ۵۰ المان اختصاصی المنتور</span>
                  </div>
                  <p className="text-xs text-neutral-600 leading-relaxed m-0">
                    تمامی ریزجزئیات هدرها، فوترها (اینماد، زرین‌پلاس، زیبال)، استوری‌ها، کارت‌های محصول و صفحات با ۵۰ المان مستقل آرکا در المنتور قابل جابه‌جایی و ویرایش هستند.
                  </p>
                </div>

                <div className="rounded-2xl border border-black/10 p-4 bg-white">
                  <div className="flex items-center gap-2 font-extrabold text-sm mb-2">
                    <ShieldCheck className="w-4 h-4" style={{ color: demoMeta.accent }} />
                    <span>سبد خرید و تسویه فارسی اختصاصی</span>
                  </div>
                  <p className="text-xs text-neutral-600 leading-relaxed m-0">
                    تمامی بخش‌های سبد خرید، تسویه‌حساب، فاکتور و حساب کاربری ووکامرس کاملاً فارسی و مطابق استایل هر ۳ دمو است و محصولات پیش‌فرض پیشنهاد شگفت‌انگیز بلافاصله پس از نصب فعال می‌شوند.
                  </p>
                </div>
              </div>

              {/* 50 Elementor Widgets Showcase */}
              <div className="rounded-2xl border border-black/10 p-5 bg-[#FAF9F7] space-y-4">
                <h4 className="text-sm font-extrabold text-[#171614] m-0">
                  فهرست ۵۰ المان اختصاصی آرکا استادیو در پنل ویرایشگر Elementor:
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {WIDGET_GROUPS.map((grp) => (
                    <div key={grp.category} className="bg-white rounded-2xl p-4 border border-black/5 space-y-2">
                      <div className="flex items-center justify-between border-b border-black/5 pb-2">
                        <span className="text-xs font-extrabold text-[#171614]">{grp.category}</span>
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: demoMeta.accent }}>
                          {grp.count} المان
                        </span>
                      </div>
                      <div className="grid grid-cols-1 gap-1.5">
                        {grp.items.map((w) => (
                          <div key={w} className="flex items-start gap-2 text-xs text-neutral-700">
                            <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: demoMeta.accent }} />
                            <span>{w}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-5">
              {/* Page Switcher Pills */}
              <div className="flex flex-wrap gap-2">
                {STANDARD_PAGES.map((p) => (
                  <button
                    key={p.key}
                    type="button"
                    onClick={() => {
                      setPageKey(p.key);
                      setContactSent(false);
                      setTrackResult('');
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer border transition-colors ${
                      pageKey === p.key
                        ? 'text-white border-transparent'
                        : 'bg-white text-neutral-700 border-black/10 hover:bg-neutral-50'
                    }`}
                    style={pageKey === p.key ? { backgroundColor: demoMeta.accent } : undefined}
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              {/* Page Content Preview Card */}
              <div className="rounded-2xl border border-black/10 p-5 sm:p-6 bg-[#FAF9F7] space-y-5">
                {pageKey === 'about' && (
                  <>
                    <div>
                      <span className="text-xs font-bold" style={{ color: demoMeta.accent }}>
                        جدول دیتابیس: {demoMeta.db}
                      </span>
                      <h3 className="text-xl font-black mt-1 mb-2">درباره فروشگاه تخصصی {demoMeta.title}</h3>
                      <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed m-0">
                        فروشگاه {demoMeta.title} با هدف دسترسی سریع و مطمئن به لوازم آرایشی و مراقبت پوستی اصل، فرمولاسیون‌های علمی و مشاوره تخصصی پوست راه‌اندازی شده است.
                      </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {[
                        { t: 'ضمانت اصالت و بچ‌کد', d: 'کلیه محصولات دارای هولوگرام اصالت و تاریخ انقضای معتبر از تامین‌کننده رسمی هستند.' },
                        { t: 'مشاوره رایگان قبل از خرید', d: 'متخصصان پوست و مو برای انتخاب دقیق‌ترین سرم و ضدآفتاب متناسب با پوست شما راهنمایی می‌کنند.' },
                        { t: 'ارسال سریع سراسر ایران', d: 'ارسال ۲ تا ۴ ساعته در تهران با پیک اختصاصی و ارسال ایمن به تمامی شهرهای کشور.' },
                      ].map((blk) => (
                        <div key={blk.t} className="bg-white rounded-2xl p-4 border border-black/5">
                          <h4 className="text-sm font-extrabold mb-1.5 mt-0">{blk.t}</h4>
                          <p className="text-xs text-neutral-600 leading-relaxed m-0">{blk.d}</p>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {pageKey === 'contact' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="bg-white rounded-2xl p-5 border border-black/5 space-y-3">
                      <h3 className="text-lg font-black m-0">اطلاعات ارتباط با {demoMeta.title}</h3>
                      <p className="text-xs text-neutral-600 leading-relaxed m-0">
                        تهران، بلوار جردن، خیابان گلستان، پلاک ۲۴ — ساختمان آرکا استادیو
                      </p>
                      <p className="text-xs font-bold m-0" dir="ltr" style={{ textAlign: 'right' }}>
                        ۰۲۱-۲۲۶۵۴۹۱۰
                      </p>
                      <p className="text-xs text-neutral-600 m-0">شنبه تا پنج‌شنبه · ساعت ۹ الی ۲۱</p>
                    </div>
                    <form
                      className="bg-white rounded-2xl p-5 border border-black/5 space-y-3"
                      onSubmit={(e) => {
                        e.preventDefault();
                        setContactSent(true);
                      }}
                    >
                      <h4 className="text-sm font-extrabold m-0">فرم تماس مستقیم (المان المنتور تماس با ما)</h4>
                      <input type="text" required placeholder="نام و نام خانوادگی" className="w-full rounded-xl border border-black/10 px-3 py-2 text-xs" />
                      <input type="text" placeholder="شماره تماس" className="w-full rounded-xl border border-black/10 px-3 py-2 text-xs" />
                      <textarea rows={3} required placeholder="متن پیام یا سوال شما..." className="w-full rounded-xl border border-black/10 px-3 py-2 text-xs" />
                      <button
                        type="submit"
                        className="px-5 py-2.5 rounded-full text-white text-xs font-extrabold cursor-pointer border-none"
                        style={{ backgroundColor: demoMeta.accent }}
                      >
                        ثبت پیام در پیشخوان
                      </button>
                      {contactSent && (
                        <p className="text-xs font-bold text-emerald-700 m-0">
                          پیام شما در نسخه وردپرسی مستقیماً در دیتابیس دمو ذخیره می‌شود.
                        </p>
                      )}
                    </form>
                  </div>
                )}

                {pageKey === 'faq' && (
                  <div className="space-y-2.5">
                    <h3 className="text-lg font-black mt-0 mb-3">سوالات متداول {demoMeta.title}</h3>
                    {FAQ_SAMPLES.map((item, idx) => (
                      <div key={item.q} className="bg-white rounded-2xl border border-black/5 overflow-hidden">
                        <button
                          type="button"
                          onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                          className="w-full px-4 py-3.5 text-right flex items-center justify-between text-xs sm:text-sm font-bold cursor-pointer bg-white border-none"
                        >
                          <span>{item.q}</span>
                          <ChevronDown className={`w-4 h-4 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                        </button>
                        {openFaq === idx && (
                          <div className="px-4 pb-4 text-xs text-neutral-600 leading-relaxed">{item.a}</div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {pageKey === 'shipping' && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {[
                      { t: 'ارسال فوری پیک تهران', d: 'ارسال سفارش‌های ثبت‌شده تا ساعت ۱۶ در همان روز. رایگان برای سبدهای بالای ۲ میلیون تومان.' },
                      { t: 'پست پیشتاز و تیپاکس', d: 'بسته‌بندی ایمن و ضدضربه به تمام شهرستان‌ها همراه با ارسال پیامک کد رهگیری پستی.' },
                      { t: '۷ روز ضمانت بازگشت کالا', d: 'امکان مرجوع یا تعویض کالا تا ۷ روز کاری در صورت عدم باز شدن پلمپ بهداشتی و فویل محصول.' },
                    ].map((blk) => (
                      <div key={blk.t} className="bg-white rounded-2xl p-4 border border-black/5">
                        <h4 className="text-sm font-extrabold mb-1.5 mt-0">{blk.t}</h4>
                        <p className="text-xs text-neutral-600 leading-relaxed m-0">{blk.d}</p>
                      </div>
                    ))}
                  </div>
                )}

                {pageKey === 'terms' && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {[
                      { t: 'محرمانگی اطلاعات کاربران', d: 'اطلاعات هویتی، تماس و نشانی مشتریان نزد فروشگاه کاملاً محرمانه مانده و تنها برای ارسال سفارش استفاده می‌شود.' },
                      { t: 'امنیت درگاه پرداخت شاپرک', d: 'کلیه پرداخت‌ها با مجوز رسمی اینماد و درگاه‌های معتبر زرین‌پلاس و زیبال به‌صورت رمزنگاری‌شده انجام می‌شوند.' },
                      { t: 'شرایط لغو و عودت وجه', d: 'تا پیش از تحویل مرسوله به واحد ارسال، امکان لغو سفارش و بازپرداخت آنی به حساب مشتری وجود دارد.' },
                    ].map((blk) => (
                      <div key={blk.t} className="bg-white rounded-2xl p-4 border border-black/5">
                        <h4 className="text-sm font-extrabold mb-1.5 mt-0">{blk.t}</h4>
                        <p className="text-xs text-neutral-600 leading-relaxed m-0">{blk.d}</p>
                      </div>
                    ))}
                  </div>
                )}

                {pageKey === 'track-order' && (
                  <form
                    className="bg-white rounded-2xl p-5 border border-black/5 max-w-lg space-y-3"
                    onSubmit={(e) => {
                      e.preventDefault();
                      setTrackResult(`سفارش #${trackOrderNo || '۱۰۴۲'} در ووکامرس آماده استعلام است (در وردپرس زنده وضعیت ارسال نمایش داده می‌شود).`);
                    }}
                  >
                    <h3 className="text-lg font-black m-0">پیگیری آنلاین سفارش ووکامرس</h3>
                    <p className="text-xs text-neutral-600 m-0">
                      در قالب وردپرس این فرم مستقیماً به سفارش‌های واقعی WooCommerce متصل است.
                    </p>
                    <input
                      type="text"
                      required
                      value={trackOrderNo}
                      onChange={(e) => setTrackOrderNo(e.target.value)}
                      placeholder="شماره سفارش ووکامرس (مثلاً 1042)"
                      className="w-full rounded-xl border border-black/10 px-3 py-2 text-xs"
                    />
                    <input
                      type="text"
                      required
                      placeholder="شماره موبایل یا ایمیل صورتحساب"
                      className="w-full rounded-xl border border-black/10 px-3 py-2 text-xs"
                    />
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-full text-white text-xs font-extrabold cursor-pointer border-none"
                      style={{ backgroundColor: demoMeta.accent }}
                    >
                      استعلام وضعیت سفارش
                    </button>
                    {trackResult && <p className="text-xs font-bold text-neutral-800 m-0">{trackResult}</p>}
                  </form>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
