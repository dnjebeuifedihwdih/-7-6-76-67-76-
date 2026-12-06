import React, { useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { D3_PRODUCTS } from '../../data/demo3Data';
import { CartItem, Product, ProductCategoryId } from '../../types/store';
import { Demo3CatalogAndGlossLab } from './Demo3CatalogAndGlossLab';
import { Demo3CommunityAndFooter } from './Demo3CommunityAndFooter';
import {
  Demo3AccountModal,
  Demo3CartDrawer,
  Demo3FloatingControls,
  Demo3QuickViewModal,
  Demo3WishlistDrawer,
} from './Demo3Drawers';
import { Demo3HeaderAndHero } from './Demo3HeaderAndHero';
import { GlassStories } from './GlassStories';

export const Demo3Store: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([
    { productId: 'd3-aqua-serum', shadeId: 's3-crystal', quantity: 1 },
  ]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([
    'd3-mirror-lip-oil',
    'd3-aqua-spf-gel',
  ]);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [quickViewShadeId, setQuickViewShadeId] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategoryId | 'all'>('all');
  const [selectedBrand, setSelectedBrand] = useState<string | 'all'>('all');
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToastMsg(null), 3200);
  };

  const handleAddToCart = (productId: string, shadeId: string) => {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.productId === productId && i.shadeId === shadeId);
      if (idx > -1) {
        return prev.map((item, i) =>
          i === idx ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { productId, shadeId, quantity: 1 }];
    });
    const prod = D3_PRODUCTS.find((p) => p.id === productId);
    showToast(`«${prod?.name || 'محصول'}» به سبد خرید آرکا بیوتی ۳ اضافه شد.`);
  };

  const handleAddBundleToCart = (productIds: string[]) => {
    setCart((prev) => {
      const next = [...prev];
      for (const pid of productIds) {
        const prod = D3_PRODUCTS.find((p) => p.id === pid);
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
    showToast('تمام محصولات ست روتین به سبد خرید اضافه شدند.');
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
    <div className="demo3-liquid min-h-screen overflow-x-clip pb-16 md:pb-6">
      <Demo3HeaderAndHero
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          setSelectedBrand('all');
        }}
        onQuickViewProduct={handleQuickView}
        onAddToCart={handleAddToCart}
        storiesSlot={
          <GlassStories
            onAddToCart={handleAddToCart}
            onQuickViewProduct={handleQuickView}
          />
        }
      />

      <main>
        <Demo3CatalogAndGlossLab
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
          onAddBundleToCart={handleAddBundleToCart}
          onQuickView={handleQuickView}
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

        <Demo3CommunityAndFooter
          onSelectBrandFilter={(brandId) => {
            setSelectedCategory('all');
            setSelectedBrand(brandId);
          }}
          onSelectConcernFilter={() => {
            setSelectedCategory('skincare');
            setSelectedBrand('all');
          }}
          onQuickViewProduct={handleQuickView}
          onShowToast={showToast}
        />
      </main>

      <Demo3FloatingControls
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
      />

      <Demo3CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
        onShowToast={showToast}
      />

      <Demo3WishlistDrawer
        open={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        wishlistIds={wishlistIds}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      <Demo3QuickViewModal
        product={quickViewProduct}
        initialShadeId={quickViewShadeId}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        isWishlisted={quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
      />

      <Demo3AccountModal
        open={accountOpen}
        onClose={() => setAccountOpen(false)}
        onShowToast={showToast}
      />

      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 d3-glass-overlay text-[#1F1218] px-5 py-3 rounded-full shadow-2xl flex items-center gap-2 text-xs font-semibold max-w-[92vw]"
        >
          <CheckCircle2 className="w-4 h-4 text-[#DB2777] shrink-0" />
          <span className="truncate">{toastMsg}</span>
        </div>
      )}
    </div>
  );
};
