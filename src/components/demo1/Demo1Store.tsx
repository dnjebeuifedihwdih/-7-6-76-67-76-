import React, { useEffect, useRef, useState } from 'react';
import { PRODUCTS } from '../../data/demo1Data';
import { CartItem, Product, ProductCategoryId } from '../../types/store';
import { ArkaStoriesBar } from './ArkaStoriesBar';
import { CatalogSections } from './CatalogSections';
import {
  AccountModal,
  BackToTopButton,
  CartDrawer,
  MobileBottomNav,
  QuickViewModal,
  WishlistDrawer,
} from './DrawersAndModals';
import { EditorialAndFooterSections } from './EditorialAndFooterSections';
import { HeaderAndMegaMenu } from './HeaderAndMegaMenu';
import { HeroAndDiscovery } from './HeroAndDiscovery';
import { InteractiveAndStorySections } from './InteractiveAndStorySections';

export const Demo1Store: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { productId: 'p-velour-lipstick', shadeId: 'sh-anabi', quantity: 1 },
  ]);
  const [wishlistIds, setWishlistIds] = useState<string[]>(['p-vitc-saffron-serum']);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [quickViewData, setQuickViewData] = useState<{
    product: Product;
    shadeId: string;
  } | null>(null);

  const [selectedCategory, setSelectedCategory] = useState<ProductCategoryId | 'all'>('all');
  const [selectedBrand, setSelectedBrand] = useState<string | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [flashSecondsLeft, setFlashSecondsLeft] = useState(5 * 3600 + 42 * 60 + 18);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setFlashSecondsLeft((prev) => (prev > 0 ? prev - 1 : 6 * 3600));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((current) => (current === msg ? null : current));
    }, 3200);
  };

  const handleAddToCart = (productId: string, shadeId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    setCartItems((prev) => {
      const existing = prev.find(
        (item) => item.productId === productId && item.shadeId === shadeId
      );
      if (existing) {
        return prev.map((item) =>
          item.productId === productId && item.shadeId === shadeId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { productId, shadeId, quantity: 1 }];
    });
    if (product) {
      showToast(`«${product.name}» به سبد خرید اضافه شد.`);
    }
  };

  const handleAddBundleToCart = (productIds: string[]) => {
    setCartItems((prev) => {
      const next = [...prev];
      productIds.forEach((pid) => {
        const prod = PRODUCTS.find((p) => p.id === pid);
        if (!prod) return;
        const sid = prod.shades[0].id;
        const idx = next.findIndex((i) => i.productId === pid && i.shadeId === sid);
        if (idx >= 0) {
          next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        } else {
          next.push({ productId: pid, shadeId: sid, quantity: 1 });
        }
      });
      return next;
    });
    showToast('تمام اقلام پکیج به سبد خرید اضافه شدند.');
    setCartOpen(true);
  };

  const handleUpdateQty = (productId: string, shadeId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.shadeId === shadeId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, shadeId: string) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.productId === productId && item.shadeId === shadeId))
    );
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      showToast(exists ? 'از علاقه‌مندی‌ها حذف شد.' : 'به لیست علاقه‌مندی‌ها اضافه شد.');
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F7F6F3] text-[#171614] overflow-x-clip">
      <HeaderAndMegaMenu
        cartCount={totalCartCount}
        wishlistCount={wishlistIds.length}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        onSelectCategory={(cat) => setSelectedCategory(cat)}
        onQuickViewProduct={(product, shadeId) => setQuickViewData({ product, shadeId })}
        onAddToCart={handleAddToCart}
        flashSecondsLeft={flashSecondsLeft}
        searchInputRef={searchInputRef}
      />

      <main>
        <ArkaStoriesBar
          onAddToCart={handleAddToCart}
          onQuickViewProduct={(product, shadeId) => setQuickViewData({ product, shadeId })}
        />

        <HeroAndDiscovery
          onSelectCategory={(cat) => setSelectedCategory(cat)}
          onQuickViewProduct={(product, shadeId) => setQuickViewData({ product, shadeId })}
          onScrollToSection={scrollToSection}
        />

        <CatalogSections
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
          onQuickView={(product, shadeId) => setQuickViewData({ product, shadeId })}
          flashSecondsLeft={flashSecondsLeft}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          selectedBrand={selectedBrand}
          onSelectBrand={setSelectedBrand}
          searchQuery={searchQuery}
          onResetFilters={() => {
            setSelectedCategory('all');
            setSelectedBrand('all');
            setSearchQuery('');
          }}
        />

        <InteractiveAndStorySections
          onAddToCart={handleAddToCart}
          onAddBundleToCart={handleAddBundleToCart}
          onSelectBrandFilter={(brandId) => {
            setSelectedCategory('all');
            setSelectedBrand(brandId);
          }}
          onSelectCategoryFilter={(cat, concernQuery) => {
            setSelectedCategory(cat);
            setSelectedBrand('all');
            if (concernQuery) setSearchQuery('');
          }}
          onQuickViewProduct={(product, shadeId) => setQuickViewData({ product, shadeId })}
        />

        <EditorialAndFooterSections
          onQuickViewProduct={(product, shadeId) => setQuickViewData({ product, shadeId })}
          onAddToCart={handleAddToCart}
          onShowToast={showToast}
        />
      </main>

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
        onShowToast={showToast}
      />

      <WishlistDrawer
        open={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        wishlistIds={wishlistIds}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      <QuickViewModal
        product={quickViewData?.product || null}
        initialShadeId={quickViewData?.shadeId || ''}
        onClose={() => setQuickViewData(null)}
        onAddToCart={handleAddToCart}
        isWishlisted={quickViewData ? wishlistIds.includes(quickViewData.product.id) : false}
        onToggleWishlist={handleToggleWishlist}
      />

      <AccountModal
        open={accountOpen}
        onClose={() => setAccountOpen(false)}
        onShowToast={showToast}
      />

      <MobileBottomNav
        cartCount={totalCartCount}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onFocusSearch={() => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          window.setTimeout(() => searchInputRef.current?.focus(), 250);
        }}
      />

      <BackToTopButton />

      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-16 md:bottom-6 right-4 sm:right-6 z-50 bg-[#171614] text-white px-4 py-3 rounded-full text-xs font-semibold shadow-xl border border-white/15 flex items-center gap-3"
        >
          <span>{toastMsg}</span>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="text-[#F4C4CC] underline cursor-pointer shrink-0"
          >
            سبد خرید
          </button>
        </div>
      )}
    </div>
  );
};
