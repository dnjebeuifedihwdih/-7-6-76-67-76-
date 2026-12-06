import React, { useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { D2_PRODUCTS } from '../../data/demo2Data';
import { CartItem, Product, ProductCategoryId } from '../../types/store';
import { Demo2CollectionAndAtelier } from './Demo2CollectionAndAtelier';
import {
  Demo2AccountModal,
  Demo2CartDrawer,
  Demo2FloatingControls,
  Demo2QuickViewModal,
  Demo2WishlistDrawer,
} from './Demo2Drawers';
import { Demo2EditorialAndFooter } from './Demo2EditorialAndFooter';
import { Demo2HeaderAndHero } from './Demo2HeaderAndHero';
import { Demo2TiltedSections } from './Demo2TiltedSections';
import { InstagramStories } from './InstagramStories';

export const Demo2Store: React.FC = () => {
  const [theme, setTheme] = useState<'dark' | 'light'>('light');
  const [cart, setCart] = useState<CartItem[]>([
    { productId: 'd2-velvet-lip', shadeId: 's-burgundy', quantity: 1 },
  ]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([
    'd2-nocturne-elixir',
    'd2-obsidian-quad',
  ]);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [quickViewShadeId, setQuickViewShadeId] = useState<string | null>(null);
  const [externalStoryIdx, setExternalStoryIdx] = useState<number | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategoryId | 'all'>('all');
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToastMsg(null), 3200);
  };

  const handleAddToCart = (productId: string, shadeId: string, qty = 1) => {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.productId === productId && i.shadeId === shadeId);
      if (idx > -1) {
        return prev.map((item, i) =>
          i === idx ? { ...item, quantity: item.quantity + qty } : item
        );
      }
      return [...prev, { productId, shadeId, quantity: qty }];
    });
    const prod = D2_PRODUCTS.find((p) => p.id === productId);
    showToast(`«${prod?.name || 'محصول'}» به سبد خرید اضافه شد.`);
  };

  const handleAddBundleToCart = (productIds: string[]) => {
    setCart((prev) => {
      const next = [...prev];
      for (const pid of productIds) {
        const prod = D2_PRODUCTS.find((p) => p.id === pid);
        if (!prod) continue;
        const shId = prod.shades[0].id;
        const idx = next.findIndex((i) => i.productId === pid && i.shadeId === shId);
        if (idx > -1) {
          next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        } else {
          next.push({ productId: pid, shadeId: shId, quantity: 1 });
        }
      }
      return next;
    });
    showToast('ست انتخابی به سبد خرید شما اضافه شد.');
    setCartOpen(true);
  };

  const handleUpdateQty = (productId: string, shadeId: string, delta: number) => {
    setCart((prev) =>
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
    setCart((prev) =>
      prev.filter((i) => !(i.productId === productId && i.shadeId === shadeId))
    );
  };

  const handleToggleWishlist = (id: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(id);
      showToast(exists ? 'از لیست منتخب حذف شد.' : 'به لیست منتخب اضافه شد.');
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    });
  };

  const handleQuickView = (product: Product, shadeId: string) => {
    setQuickViewProduct(product);
    setQuickViewShadeId(shadeId);
  };

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div
      className={`demo2-nocturne min-h-screen overflow-x-clip ${
        theme === 'light' ? 'd2-light' : ''
      }`}
    >
      <Demo2HeaderAndHero
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        onOpenFirstStory={() => setExternalStoryIdx(0)}
        onSelectCategory={(cat) => setSelectedCategory(cat)}
        onQuickViewProduct={handleQuickView}
        onAddToCart={handleAddToCart}
        onShowToast={showToast}
        storiesSlot={
          <InstagramStories
            onAddToCart={handleAddToCart}
            onQuickViewProduct={handleQuickView}
            externalOpenIndex={externalStoryIdx}
            onClearExternalOpen={() => setExternalStoryIdx(null)}
          />
        }
      />

      <main>
        <Demo2CollectionAndAtelier
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
          onAddBundleToCart={handleAddBundleToCart}
          onQuickView={handleQuickView}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          searchQuery={searchQuery}
          onResetFilters={() => {
            setSelectedCategory('all');
            setSearchQuery('');
          }}
        />

        <Demo2TiltedSections
          onQuickViewProduct={handleQuickView}
          onAddBundleToCart={handleAddBundleToCart}
          onAddToCart={handleAddToCart}
        />

        <Demo2EditorialAndFooter
          onAddBundleToCart={handleAddBundleToCart}
          onQuickViewProduct={handleQuickView}
          onShowToast={showToast}
        />
      </main>

      <Demo2FloatingControls
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
      />

      <Demo2CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
        onShowToast={showToast}
      />

      <Demo2WishlistDrawer
        open={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        wishlistIds={wishlistIds}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      <Demo2QuickViewModal
        product={quickViewProduct}
        initialShadeId={quickViewShadeId}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        isWishlisted={quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
      />

      <Demo2AccountModal
        open={accountOpen}
        onClose={() => setAccountOpen(false)}
        onShowToast={showToast}
      />

      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 d2-glass-surface text-[var(--d2-ink)] px-5 py-3 rounded-full border border-[var(--d2-accent)] shadow-2xl flex items-center gap-2 text-xs font-medium max-w-[92vw]"
        >
          <CheckCircle2 className="w-4 h-4 text-[var(--d2-accent)] shrink-0" />
          <span className="truncate">{toastMsg}</span>
        </div>
      )}
    </div>
  );
};
