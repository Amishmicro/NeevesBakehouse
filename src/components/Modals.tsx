import React, { useState } from 'react';
import { BAKERY_PRODUCTS, BakeryProduct } from '../data/bakeryData';
import { SafeImage } from './SafeImage';

interface ProductModalProps {
  product: BakeryProduct | null;
  onClose: () => void;
  onAdd: (
    product: BakeryProduct,
    options: { eggless: boolean; variantId: string }
  ) => void;
}

export const ProductDetailModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAdd,
}) => {
  const [selectedVariantId, setSelectedVariantId] = useState<string>('single');
  const [eggless, setEggless] = useState<boolean>(true);

  if (!product) return null;

  const variants = product.variants;
  const activeVariant =
    variants?.find((v) => v.id === selectedVariantId) ?? variants?.[0];
  const displayPrice = activeVariant ? activeVariant.price : product.price;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-primary/50 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-surface-container-lowest rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="md:col-span-5 relative aspect-[4/3] md:aspect-auto bg-surface-container">
          <SafeImage
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            fallbackLabel={product.name}
          />
          <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-secondary text-on-secondary text-[10px] font-bold">
            {product.badge}
          </span>
        </div>

        <div className="md:col-span-7 p-6 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-display text-[22px] leading-[28px] font-semibold text-primary">
                {product.name}
              </h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="w-8 h-8 rounded-full bg-surface-container hover:bg-surface-container-high flex items-center justify-center text-on-surface cursor-pointer shrink-0"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            <p className="text-[13px] leading-[20px] text-on-surface-variant">
              {product.description}
            </p>

            {/* Variants selector if product offers packs */}
            {variants && (
              <div className="space-y-1.5 pt-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
                  Choose Pack Size
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {variants.map((v) => {
                    const active = (activeVariant?.id ?? 'single') === v.id;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setSelectedVariantId(v.id)}
                        className={`p-2.5 rounded-xl text-left transition-all cursor-pointer border ${
                          active
                            ? 'bg-secondary-fixed border-secondary text-on-secondary-fixed'
                            : 'bg-surface-container-low border-outline-variant/40 text-on-surface'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[12px] font-bold">{v.label}</span>
                          <span className="text-[12px] font-bold text-secondary tabular-nums">
                            ${v.price.toFixed(2)}
                          </span>
                        </div>
                        <span className="text-[11px] text-on-surface-variant block">
                          {v.servingNote}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Eggless toggle */}
            {product.egglessAvailable && (
              <div className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px] text-on-tertiary-container">
                    eco
                  </span>
                  <div>
                    <p className="text-[12px] font-bold text-primary">
                      100% Eggless Preparation
                    </p>
                    <p className="text-[11px] text-on-surface-variant">
                      Pure vegetarian batch crafted separately
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={eggless}
                  onClick={() => setEggless((prev) => !prev)}
                  className={`w-11 h-6 rounded-full transition-colors p-0.5 cursor-pointer ${
                    eggless ? 'bg-secondary' : 'bg-outline-variant'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-surface-container-lowest transition-transform ${
                      eggless ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            )}

            <div className="space-y-1.5 text-[12px] text-on-surface-variant pt-1">
              <p>
                <strong className="text-primary">Serving Note:</strong> {product.servingTip}
              </p>
              <p>
                <strong className="text-primary">Allergens:</strong>{' '}
                {product.allergens.join(' · ')}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onAdd(product, {
                eggless,
                variantId: activeVariant?.id ?? 'single',
              });
              onClose();
            }}
            className="w-full py-3.5 px-5 rounded-full bg-secondary hover:bg-on-secondary-container text-on-secondary text-[13px] font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer tabular-nums"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            <span>Add to Craving Box • ${displayPrice.toFixed(2)}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

interface BespokeBoxModalProps {
  open: boolean;
  onClose: () => void;
  onAddCustomSelection: (products: BakeryProduct[], boxSize: 4 | 6) => void;
}

export const BespokeBoxModal: React.FC<BespokeBoxModalProps> = ({
  open,
  onClose,
  onAddCustomSelection,
}) => {
  const [boxSize, setBoxSize] = useState<4 | 6>(4);
  const [selectedIds, setSelectedIds] = useState<string[]>([
    'kinder-nutella-tub',
    'fudgy-crinkle-brownie-slabs',
    'caramel-swirl-cloches',
    'cookie-bites-ganache',
  ]);

  if (!open) return null;

  const eligibleProducts = BAKERY_PRODUCTS.filter((p) => p.price <= 14.5);

  const toggleItem = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= boxSize) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const handleBoxSizeChange = (size: 4 | 6) => {
    setBoxSize(size);
    if (size === 4 && selectedIds.length > 4) {
      setSelectedIds((prev) => prev.slice(0, 4));
    }
  };

  const selectedProducts = selectedIds
    .map((id) => eligibleProducts.find((p) => p.id === id))
    .filter((p): p is BakeryProduct => Boolean(p));

  const boxSubtotal = selectedProducts.reduce((sum, p) => sum + p.price, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-primary/50 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] bg-surface-container-lowest rounded-3xl overflow-hidden shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 bg-primary-container text-surface flex items-center justify-between gap-4">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-secondary-fixed font-bold">
              Luxury Ribbon Presentation
            </span>
            <h3 className="font-display text-[24px] font-semibold">
              Curate Your Bespoke Craving Box
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close box builder"
            className="w-9 h-9 rounded-full bg-surface/10 hover:bg-surface/20 flex items-center justify-center text-surface cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5">
          {/* Box size toggle */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-surface-container-low p-3 rounded-2xl">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleBoxSizeChange(4)}
                className={`px-4 py-2 rounded-xl text-[12px] font-bold transition-all cursor-pointer ${
                  boxSize === 4
                    ? 'bg-secondary text-on-secondary shadow-sm'
                    : 'bg-surface-container-lowest text-on-surface'
                }`}
              >
                Box of 4 Treats
              </button>
              <button
                type="button"
                onClick={() => handleBoxSizeChange(6)}
                className={`px-4 py-2 rounded-xl text-[12px] font-bold transition-all cursor-pointer ${
                  boxSize === 6
                    ? 'bg-secondary text-on-secondary shadow-sm'
                    : 'bg-surface-container-lowest text-on-surface'
                }`}
              >
                Grand Box of 6 Treats
              </button>
            </div>
            <span className="text-[12px] font-bold text-secondary tabular-nums">
              Selected {selectedProducts.length} / {boxSize} slots
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {eligibleProducts.map((item) => {
              const isSelected = selectedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  className={`flex items-center gap-3 p-3 rounded-2xl text-left transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-secondary-fixed/60 border-secondary'
                      : 'bg-surface-container-low border-transparent hover:bg-surface-container'
                  }`}
                >
                  <SafeImage
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-14 rounded-xl object-cover shrink-0"
                    fallbackLabel={item.shortName}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-bold text-primary truncate">
                      {item.shortName}
                    </p>
                    <p className="text-[11px] text-on-surface-variant truncate">
                      {item.shortNote}
                    </p>
                    <p className="text-[12px] font-bold text-secondary tabular-nums mt-0.5">
                      ${item.price.toFixed(2)}
                    </p>
                  </div>
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                      isSelected
                        ? 'bg-secondary text-on-secondary'
                        : 'bg-surface-container-high text-on-surface-variant'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[15px]">
                      {isSelected ? 'check' : 'add'}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="px-6 py-4 bg-surface-container-low border-t border-outline-variant/30 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            <p className="text-[12px] text-on-surface-variant">
              Includes complimentary thermal box &amp; calligraphy ribbon card
            </p>
            <p className="text-[15px] font-bold text-primary tabular-nums">
              Selection Total: ${boxSubtotal.toFixed(2)}
            </p>
          </div>
          <button
            type="button"
            disabled={selectedProducts.length !== boxSize}
            onClick={() => {
              onAddCustomSelection(selectedProducts, boxSize);
              onClose();
            }}
            className="w-full sm:w-auto px-6 py-3 rounded-full bg-secondary disabled:bg-outline-variant text-on-secondary text-[13px] font-bold cursor-pointer disabled:cursor-not-allowed transition-colors"
          >
            {selectedProducts.length === boxSize
              ? `Add ${boxSize}-Treat Box to Order`
              : `Select ${boxSize - selectedProducts.length} more`}
          </button>
        </div>
      </div>
    </div>
  );
};

interface AllergenGuideModalProps {
  open: boolean;
  onClose: () => void;
}

export const AllergenGuideModal: React.FC<AllergenGuideModalProps> = ({
  open,
  onClose,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-primary/50 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-surface-container-lowest rounded-3xl overflow-hidden shadow-2xl p-6 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-secondary">
              Kitchen Transparency
            </span>
            <h3 className="font-display text-[24px] font-semibold text-primary">
              Dietary &amp; Allergen Guide
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dietary guide"
            className="w-9 h-9 rounded-full bg-surface-container hover:bg-surface-container-high flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        <div className="space-y-3 text-[13px] leading-[20px] text-on-surface-variant">
          <div className="p-3.5 rounded-xl bg-surface-container-low">
            <p className="font-bold text-primary mb-1">100% Pure Vegetarian &amp; Eggless</p>
            <p>
              All 12 menu items can be prepared 100% eggless upon selection using our cultured European butter and Madagascar vanilla sponge recipes.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-surface-container-low">
            <p className="font-bold text-primary mb-1">Allergens Present in Kitchen</p>
            <p>
              Our small-batch cloud kitchen works with dairy, wheat gluten, soy lecithin (in 70% Belgian couverture), hazelnuts (Kinder Nutella Tub), and walnuts (Assorted Luxury Treat Box).
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-surface-container-low">
            <p className="font-bold text-primary mb-1">Freshness &amp; Reheating</p>
            <p>
              Chilled items such as Classic Espresso Tiramisu Tubs should be refrigerated at 4°C. Cookie Pies and Ganache Dips are best warmed for 12–15 seconds right before serving.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
