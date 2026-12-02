import { useEffect, useState } from 'react';
import { CheckoutPage } from './components/CheckoutPage';
import { CravingBoxDrawer } from './components/CravingBoxDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { MenuPage } from './components/MenuPage';
import {
  AllergenGuideModal,
  BespokeBoxModal,
  ProductDetailModal,
} from './components/Modals';
import {
  BakeryProduct,
  CategoryId,
  CravingBoxItem,
  INITIAL_CRAVING_BOX,
  VOUCHERS,
} from './data/bakeryData';

const STORAGE_KEY = 'neeves_craving_box_v1';

export default function App() {
  const [activeView, setActiveView] = useState<'menu' | 'checkout'>('menu');
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');

  const [boxItems, setBoxItems] = useState<CravingBoxItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // Ignore storage errors
    }
    return INITIAL_CRAVING_BOX;
  });

  const [appliedVoucherCode, setAppliedVoucherCode] = useState<string>('DAWNBATCH');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<BakeryProduct | null>(null);
  const [isBoxBuilderOpen, setIsBoxBuilderOpen] = useState(false);
  const [isAllergenGuideOpen, setIsAllergenGuideOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(boxItems));
    } catch {
      // Ignore storage errors
    }
  }, [boxItems]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (message: string) => {
    setToastMessage(message);
  };

  const totalTreats = boxItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToBox = (
    product: BakeryProduct,
    options?: { eggless?: boolean; variantId?: string }
  ) => {
    const variantId = options?.variantId ?? 'single';
    const variant = product.variants?.find((v) => v.id === variantId);
    const unitPrice = variant ? variant.price : product.price;
    const unitLabel = variant ? variant.servingNote : product.unitLabel;
    const eggless = options?.eggless ?? product.egglessAvailable;

    setBoxItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.productId === product.id && item.variantId === variantId
      );
      if (existingIndex >= 0) {
        return prev.map((item, idx) =>
          idx === existingIndex ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          variantId,
          name: variant ? `${product.name} (${variant.label})` : product.name,
          shortName: variant
            ? `${product.shortName} (${variant.label})`
            : product.shortName,
          unitPrice,
          quantity: 1,
          eggless,
          image: product.image,
          shortNote: product.shortNote,
          unitLabel,
          badgeTag: eggless ? '100% Eggless' : product.badge,
        },
      ];
    });

    showToast(`Added: ${product.shortName}`);
  };

  const handleUpdateQuantity = (
    productId: string,
    variantId: string,
    delta: number
  ) => {
    setBoxItems((prev) =>
      prev
        .map((item) => {
          if (item.productId === productId && item.variantId === variantId) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleToggleEggless = (productId: string, variantId: string) => {
    setBoxItems((prev) =>
      prev.map((item) =>
        item.productId === productId && item.variantId === variantId
          ? { ...item, eggless: !item.eggless }
          : item
      )
    );
  };

  const handleAddCustomBox = (products: BakeryProduct[], boxSize: 4 | 6) => {
    products.forEach((product) => {
      handleAddToBox(product, { eggless: product.egglessAvailable, variantId: 'single' });
    });
    showToast(`Added your bespoke ${boxSize}-treat Craving Box!`);
  };

  const handleApplyVoucher = (code: string) => {
    const rule = VOUCHERS[code.toUpperCase()];
    if (!rule) {
      return {
        ok: false,
        message: 'Voucher code not recognized. Try DAWNBATCH or NEEVE10.',
      };
    }
    setAppliedVoucherCode(rule.code);
    return { ok: true, message: rule.description };
  };

  const handleSelectCategoryAndScroll = (category: CategoryId) => {
    setActiveCategory(category);
    if (activeView !== 'menu') {
      setActiveView('menu');
      window.setTimeout(() => {
        document
          .getElementById('menu-showcase')
          ?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document
        .getElementById('menu-showcase')
        ?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToSection = (sectionId: string) => {
    if (activeView !== 'menu') {
      setActiveView('menu');
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavigateView = (view: 'menu' | 'checkout') => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const buildWhatsAppHref = () => {
    if (boxItems.length === 0) {
      return 'https://wa.me/?text=' + encodeURIComponent("Hello Neeve's Bakehouse! I'd like to inquire about today's fresh bakes.");
    }
    const totalAmount = boxItems
      .reduce((sum, i) => sum + i.unitPrice * i.quantity, 0)
      .toFixed(2);
    const list = boxItems.map((i) => `${i.quantity}x ${i.shortName}`).join(', ');
    return (
      'https://wa.me/?text=' +
      encodeURIComponent(
        `Hello Neeve's Bakehouse! I'd like to place an order for: ${list} (Subtotal: $${totalAmount}) for today's fresh dispatch slot.`
      )
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header
        activeView={activeView}
        activeCategory={activeCategory}
        totalItems={totalTreats}
        onNavigateView={handleNavigateView}
        onSelectCategoryAndScroll={handleSelectCategoryAndScroll}
        onScrollToSection={handleScrollToSection}
        onOpenDrawer={() => setIsDrawerOpen(true)}
      />

      <main className="w-full pt-28 flex-1 bg-surface">
        {activeView === 'menu' ? (
          <MenuPage
            activeCategory={activeCategory}
            boxItems={boxItems}
            onSelectCategory={setActiveCategory}
            onAddToBox={handleAddToBox}
            onUpdateQuantity={handleUpdateQuantity}
            onOpenProductModal={(product) => setSelectedProduct(product)}
            onOpenBoxBuilder={() => setIsBoxBuilderOpen(true)}
            onOpenDrawer={() => setIsDrawerOpen(true)}
            onGoToCheckout={() => handleNavigateView('checkout')}
            whatsAppHref={buildWhatsAppHref()}
          />
        ) : (
          <CheckoutPage
            boxItems={boxItems}
            appliedVoucherCode={appliedVoucherCode}
            onApplyVoucher={handleApplyVoucher}
            onRemoveVoucher={() => setAppliedVoucherCode('')}
            onUpdateQuantity={handleUpdateQuantity}
            onLoadSignatureBox={() => {
              setBoxItems(INITIAL_CRAVING_BOX);
              setAppliedVoucherCode('DAWNBATCH');
              showToast("Loaded Chef's 5-Item Signature Craving Box!");
            }}
            onBackToMenu={() => handleNavigateView('menu')}
            onShowToast={showToast}
            onOrderConfirmedReset={() => setBoxItems([])}
          />
        )}
      </main>

      <Footer
        onOpenAllergenGuide={() => setIsAllergenGuideOpen(true)}
        onShowToast={showToast}
        onBuildWhatsAppMessage={buildWhatsAppHref}
      />

      {/* Slide-over Craving Box Drawer */}
      <CravingBoxDrawer
        open={isDrawerOpen}
        boxItems={boxItems}
        onClose={() => setIsDrawerOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onToggleEggless={handleToggleEggless}
        onLoadSignatureBox={() => {
          setBoxItems(INITIAL_CRAVING_BOX);
          setAppliedVoucherCode('DAWNBATCH');
          showToast("Loaded Chef's 5-Item Signature Craving Box!");
        }}
        onClearBox={() => {
          setBoxItems([]);
          showToast('Craving Box cleared.');
        }}
        onProceedToCheckout={() => handleNavigateView('checkout')}
        whatsAppHref={buildWhatsAppHref()}
      />

      {/* Product Detail Modal */}
      <ProductDetailModal
        key={selectedProduct?.id ?? 'closed'}
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAdd={handleAddToBox}
      />

      {/* Bespoke Craving Box Builder Modal */}
      <BespokeBoxModal
        open={isBoxBuilderOpen}
        onClose={() => setIsBoxBuilderOpen(false)}
        onAddCustomSelection={handleAddCustomBox}
      />

      {/* Dietary & Allergen Guide Modal */}
      <AllergenGuideModal
        open={isAllergenGuideOpen}
        onClose={() => setIsAllergenGuideOpen(false)}
      />

      {/* Toast Notification */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed top-28 right-4 z-50 transition-all duration-300 bg-surface-container-lowest text-primary px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2 border border-outline-variant/30 ${
          toastMessage
            ? 'translate-x-0 opacity-100'
            : 'translate-x-8 opacity-0 pointer-events-none'
        }`}
      >
        <span className="material-symbols-outlined text-secondary text-[20px]">
          cookie
        </span>
        <span className="text-[12px] font-bold">{toastMessage ?? ''}</span>
      </div>
    </div>
  );
}
