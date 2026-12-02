import React from 'react';
import { CravingBoxItem } from '../data/bakeryData';
import { SafeImage } from './SafeImage';

interface CravingBoxDrawerProps {
  open: boolean;
  boxItems: CravingBoxItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, variantId: string, delta: number) => void;
  onToggleEggless: (productId: string, variantId: string) => void;
  onLoadSignatureBox: () => void;
  onClearBox: () => void;
  onProceedToCheckout: () => void;
  whatsAppHref: string;
}

export const CravingBoxDrawer: React.FC<CravingBoxDrawerProps> = ({
  open,
  boxItems,
  onClose,
  onUpdateQuantity,
  onToggleEggless,
  onLoadSignatureBox,
  onClearBox,
  onProceedToCheckout,
  whatsAppHref,
}) => {
  if (!open) return null;

  const totalTreats = boxItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = boxItems.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-primary/45 backdrop-blur-xs"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md bg-surface-container-lowest h-full shadow-2xl flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-5 bg-primary-container text-surface flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-on-secondary shrink-0">
              <span className="material-symbols-outlined text-[20px]">shopping_bag</span>
            </div>
            <div>
              <h3 className="font-display text-[20px] font-semibold leading-tight">
                Your Craving Box
              </h3>
              <p className="text-[12px] text-on-primary-container tabular-nums">
                {boxItems.length} {boxItems.length === 1 ? 'item' : 'items'} •{' '}
                {totalTreats} {totalTreats === 1 ? 'treat' : 'treats'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Craving Box"
            className="w-9 h-9 rounded-full bg-surface/10 hover:bg-surface/20 flex items-center justify-center text-surface cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Drawer Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {boxItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4 space-y-4">
              <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined text-[32px]">cookie</span>
              </div>
              <div className="space-y-1">
                <p className="font-display text-[20px] font-semibold text-primary">
                  Your Craving Box is empty
                </p>
                <p className="text-[13px] text-on-surface-variant">
                  Add small-batch brownies, dessert tubs, or crystal cloche cupcakes from today&apos;s oven run.
                </p>
              </div>
              <button
                type="button"
                onClick={onLoadSignatureBox}
                className="px-5 py-2.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[12px] font-bold hover:bg-secondary hover:text-on-secondary transition-colors cursor-pointer"
              >
                Load Chef&apos;s 5-Item Signature Box
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between text-[11px] text-on-surface-variant px-1">
                <span>Tap eggless badge to toggle preparation</span>
                <button
                  type="button"
                  onClick={onClearBox}
                  className="text-error font-semibold hover:underline cursor-pointer"
                >
                  Clear box
                </button>
              </div>

              {boxItems.map((item) => (
                <div
                  key={`${item.productId}-${item.variantId}`}
                  className="flex items-start gap-3 p-3 rounded-2xl bg-surface-container-low"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-xl object-cover shrink-0"
                    fallbackLabel={item.shortName}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-[14px] font-bold text-primary truncate">
                        {item.shortName}
                      </h4>
                      <span className="text-[13px] font-bold text-primary tabular-nums shrink-0">
                        ${(item.unitPrice * item.quantity).toFixed(2)}
                      </span>
                    </div>
                    <p className="text-[11px] text-on-surface-variant italic truncate">
                      {item.shortNote}
                    </p>

                    <div className="flex items-center justify-between pt-2">
                      <div className="inline-flex items-center gap-1.5 bg-surface-container-lowest rounded-full px-1.5 py-0.5 border border-outline-variant/40">
                        <button
                          type="button"
                          aria-label={`Remove one ${item.shortName}`}
                          onClick={() =>
                            onUpdateQuantity(item.productId, item.variantId, -1)
                          }
                          className="w-6 h-6 rounded-full hover:bg-surface-container flex items-center justify-center text-primary cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[15px]">
                            remove
                          </span>
                        </button>
                        <span className="text-[12px] font-bold tabular-nums px-1.5">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Add one ${item.shortName}`}
                          onClick={() =>
                            onUpdateQuantity(item.productId, item.variantId, 1)
                          }
                          className="w-6 h-6 rounded-full hover:bg-surface-container flex items-center justify-center text-primary cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[15px]">
                            add
                          </span>
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleEggless(item.productId, item.variantId)}
                        className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full cursor-pointer transition-colors ${
                          item.eggless
                            ? 'bg-tertiary-fixed text-on-tertiary-fixed'
                            : 'bg-surface-container text-on-surface-variant'
                        }`}
                      >
                        {item.eggless ? '100% Eggless' : 'Classic Bake'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="p-5 bg-surface-container-low border-t border-outline-variant/30 space-y-3">
          <div className="flex items-baseline justify-between">
            <span className="text-[13px] font-semibold text-on-surface-variant">
              Box Subtotal (before DAWNBATCH -$5)
            </span>
            <span className="font-display text-[22px] font-bold text-secondary tabular-nums">
              ${subtotal.toFixed(2)}
            </span>
          </div>

          <button
            type="button"
            disabled={boxItems.length === 0}
            onClick={() => {
              onClose();
              onProceedToCheckout();
            }}
            className="w-full py-3.5 px-5 rounded-full bg-secondary hover:bg-on-secondary-container disabled:bg-outline-variant text-on-secondary text-[13px] font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:cursor-not-allowed shadow-md"
          >
            <span className="material-symbols-outlined text-[18px]">lock</span>
            <span>Proceed to Direct Checkout</span>
          </button>

          <a
            href={whatsAppHref}
            rel="noopener noreferrer"
            target="_blank"
            className="w-full py-2.5 px-4 rounded-full bg-surface-container-lowest border border-outline-variant/50 hover:bg-surface-container text-primary text-[12px] font-bold flex items-center justify-center gap-2 transition-colors"
          >
            <span className="material-symbols-outlined text-[16px] text-secondary">
              chat
            </span>
            <span>Or Order via WhatsApp</span>
          </a>
        </div>
      </aside>
    </div>
  );
};
