import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronLeft } from 'lucide-react';
import { D2_BRANDS, D2_IMAGES, D2_PRODUCTS } from '../../data/demo2Data';
import { Product } from '../../types/store';

interface Demo2TiltedSectionsProps {
  onQuickViewProduct: (product: Product, shadeId: string) => void;
  onAddBundleToCart: (productIds: string[]) => void;
  onAddToCart: (productId: string, shadeId: string) => void;
}

const TILTED_BOTANICAL_FRAMES = [
  {
    id: 'tb-1',
    kicker: 'آبرسانی شبانه',
    title: 'اکسیر زعفران خراسان',
    productId: 'd2-nocturne-elixir',
    image: D2_IMAGES.saffronFlatlay,
    tilt: 'md:-rotate-2',
  },
  {
    id: 'tb-2',
    kicker: 'آرایش ماندگار',
    title: 'رژلب مخملی انار ساوه',
    productId: 'd2-velvet-lip',
    image: D2_IMAGES.luxLipEditorial,
    tilt: 'md:rotate-2 md:translate-y-4',
  },
  {
    id: 'tb-3',
    kicker: 'ابریشم چشم',
    title: 'پالت شامپاین آتلیه',
    productId: 'd2-obsidian-quad',
    image: D2_IMAGES.luxEyePalette,
    tilt: 'md:-rotate-1',
  },
];

export const Demo2TiltedSections: React.FC<Demo2TiltedSectionsProps> = ({
  onQuickViewProduct,
}) => {
  const reduced = useReducedMotion();

  const revealProps = (delay = 0) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.1 },
          transition: { duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  const parfumProd =
    D2_PRODUCTS.find((p) => p.id === 'd2-atelier-parfum') || D2_PRODUCTS[0];

  return (
    <div className="space-y-12 py-4">
      {/* 1. «محبوب‌ترین برندها» Strip matching Screenshot 7204 */}
      <motion.section
        id="d2-brands"
        {...revealProps()}
        className="max-w-[1400px] mx-auto px-4 sm:px-6 space-y-4"
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-6 rounded-full bg-[var(--d2-accent)]" />
            <h2 className="d2-display text-lg sm:text-xl font-bold text-[var(--d2-ink)]">
              محبوب‌ترین برندها
            </h2>
          </div>
          <a
            href="#d2-collection"
            className="text-xs font-semibold text-[var(--d2-accent)] hover:underline flex items-center gap-1"
          >
            <span>مشاهده همه</span>
            <ChevronLeft className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {D2_BRANDS.map((b) => (
            <a
              key={b.id}
              href="#d2-collection"
              className="rounded-2xl bg-[var(--d2-surface)] border border-[var(--d2-border)] hover:border-[var(--d2-accent)] p-4 flex flex-col items-center justify-center text-center gap-1 transition-all hover:-translate-y-0.5 shadow-xs"
            >
              <span
                className="font-latin-lux text-xs font-extrabold tracking-wider"
                style={{ color: b.accent }}
              >
                {b.en}
              </span>
              <span className="text-[11px] font-medium text-[var(--d2-ink-sub)]">{b.name}</span>
            </a>
          ))}
        </div>
      </motion.section>

      {/* 2. Wide Pastel Lavender Fragrance Banner matching Screenshot 7204 */}
      <motion.section {...revealProps()} className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="rounded-[28px] overflow-hidden bg-gradient-to-l from-[#E0F2FE] via-[#EDE9FE] to-[#FCE7F3] border border-white p-6 sm:p-9 grid grid-cols-1 md:grid-cols-12 gap-6 items-center shadow-md text-[#1E1B24]">
          <div className="md:col-span-8 space-y-2.5">
            <h2 className="d2-display text-xl sm:text-3xl font-bold text-[#1E1B24]">
              رایحه‌ای که هواتو عوض می‌کنه!
            </h2>
            <p className="text-xs sm:text-sm text-[#4C4556]">
              انواع ادوپرفیوم‌های گل محمدی کاشان، عنبر دودی و عطرهای خنک روزانه با ماندگاری ۲۴ ساعته
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onQuickViewProduct(parfumProd, parfumProd.shades[0].id)}
                className="px-5 py-2.5 rounded-full bg-[#3B82F6] hover:bg-[#2563EB] text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>مشاهده و خرید عطر</span>
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="md:col-span-4 flex justify-center md:justify-end">
            <img
              src={D2_IMAGES.perfumeFlacon}
              alt={parfumProd.name}
              referrerPolicy="no-referrer"
              className="w-36 h-36 sm:w-44 sm:h-44 rounded-3xl object-cover shadow-lg border-2 border-white"
            />
          </div>
        </div>
      </motion.section>

      {/* 3. Playful Tilted Scroll-Animated Atelier Trio (subtle tilted accent preserved) */}
      <motion.section {...revealProps()} className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pb-3">
          {TILTED_BOTANICAL_FRAMES.map((frame, idx) => {
            const prod = D2_PRODUCTS.find((p) => p.id === frame.productId) || D2_PRODUCTS[0];
            return (
              <motion.button
                key={frame.id}
                type="button"
                {...revealProps(idx * 0.06)}
                onClick={() => onQuickViewProduct(prod, prod.shades[0].id)}
                className={`group rounded-[26px] overflow-hidden bg-[var(--d2-surface)] border border-[var(--d2-border)] shadow-[var(--d2-shadow)] text-right transition-transform duration-300 hover:rotate-0 hover:-translate-y-1 cursor-pointer ${frame.tilt}`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={frame.image}
                    alt={frame.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-semibold text-[var(--d2-accent)]">{frame.kicker}</p>
                    <h3 className="d2-display text-sm sm:text-base font-bold text-[var(--d2-ink)]">
                      {frame.title}
                    </h3>
                  </div>
                  <ChevronLeft className="w-4 h-4 text-[var(--d2-ink-muted)] group-hover:text-[var(--d2-accent)] shrink-0" />
                </div>
              </motion.button>
            );
          })}
        </div>
      </motion.section>
    </div>
  );
};
