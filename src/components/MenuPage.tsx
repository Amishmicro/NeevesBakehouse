import React from 'react';
import {
  BAKERY_PRODUCTS,
  BakeryProduct,
  CATEGORY_FILTERS,
  CategoryId,
  CravingBoxItem,
  KITCHEN_GALLERY,
} from '../data/bakeryData';
import { SafeImage } from './SafeImage';

interface MenuPageProps {
  activeCategory: CategoryId;
  boxItems: CravingBoxItem[];
  onSelectCategory: (category: CategoryId) => void;
  onAddToBox: (
    product: BakeryProduct,
    options?: { eggless?: boolean; variantId?: string }
  ) => void;
  onUpdateQuantity: (productId: string, variantId: string, delta: number) => void;
  onOpenProductModal: (product: BakeryProduct) => void;
  onOpenBoxBuilder: () => void;
  onOpenDrawer: () => void;
  onGoToCheckout: () => void;
  whatsAppHref: string;
}

export const MenuPage: React.FC<MenuPageProps> = ({
  activeCategory,
  boxItems,
  onSelectCategory,
  onAddToBox,
  onUpdateQuantity,
  onOpenProductModal,
  onOpenBoxBuilder,
  onOpenDrawer,
  onGoToCheckout,
  whatsAppHref,
}) => {
  const filteredProducts =
    activeCategory === 'all'
      ? BAKERY_PRODUCTS
      : BAKERY_PRODUCTS.filter((p) => p.category === activeCategory);

  const heroProduct = BAKERY_PRODUCTS[0];

  const totalTreats = boxItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = boxItems.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  const getProductQtyInBox = (productId: string) =>
    boxItems
      .filter((item) => item.productId === productId)
      .reduce((sum, item) => sum + item.quantity, 0);

  const getBadgeClasses = (style: BakeryProduct['badgeStyle']) => {
    switch (style) {
      case 'secondary':
        return 'bg-secondary text-on-secondary';
      case 'primary':
        return 'bg-primary-container text-surface';
      case 'secondary-fixed':
        return 'bg-secondary-fixed text-on-secondary-fixed';
      case 'tertiary-fixed':
        return 'bg-tertiary-fixed text-on-tertiary-fixed';
    }
  };

  return (
    <div className="flex flex-col w-full pb-24">
      {/* HERO SECTION */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-surface-container-low via-surface to-background px-4 lg:px-12 py-10">
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left Column: Copy & CTAs */}
          <div className="lg:col-span-6 flex flex-col items-start gap-4 z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed shadow-sm">
              <span className="w-2 h-2 rounded-full bg-secondary" />
              <span className="text-[10px] font-bold uppercase tracking-wider">
                Morning Oven Run • Authentic Small Batches
              </span>
            </div>

            <h1
              className="font-display text-[38px] sm:text-[48px] lg:text-[56px] font-bold text-primary tracking-[-0.02em] leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              Fresh Small-Batch Bakes.{' '}
              <span className="italic text-secondary block sm:inline">
                Pure Unapologetic
              </span>{' '}
              Indulgence.
            </h1>

            <p className="text-[17px] lg:text-[18px] leading-[28px] text-on-surface-variant max-w-xl">
              Artisanal cloud kitchen bakes crafted in small batches. Made with Belgian couverture, slow-churned European butter, and delivered fresh across the city.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2 w-full sm:w-auto">
              <a
                href="#menu-showcase"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-secondary text-on-secondary text-[14px] font-semibold tracking-wide shadow-[0_8px_20px_rgba(217,130,43,0.35)] hover:bg-on-secondary-container hover:scale-[1.02] active:scale-[0.98] transition-all whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[20px]">cookie</span>
                <span>Explore Menu</span>
              </a>

              <button
                type="button"
                onClick={onGoToCheckout}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-primary-container text-surface text-[14px] font-semibold tracking-wide hover:bg-surface-variant hover:text-on-surface transition-all cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-secondary-fixed text-[20px]">
                  shopping_bag
                </span>
                <span>Direct Checkout</span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container tabular-nums">
                  {totalTreats} {totalTreats === 1 ? 'item' : 'items'}
                </span>
              </button>
            </div>

            {/* Quick Trust Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-4 w-full">
              <div className="flex items-center gap-2 p-2.5 rounded-lg bg-surface-container">
                <span className="material-symbols-outlined text-secondary text-[18px]">
                  oven_gen
                </span>
                <span className="text-[11px] font-semibold text-on-surface leading-tight">
                  Daily Dawn Bake
                </span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-lg bg-surface-container">
                <span className="material-symbols-outlined text-secondary text-[18px]">
                  verified
                </span>
                <span className="text-[11px] font-semibold text-on-surface leading-tight">
                  Belgian Couverture
                </span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-lg bg-surface-container">
                <span className="material-symbols-outlined text-secondary text-[18px]">
                  moped
                </span>
                <span className="text-[11px] font-semibold text-on-surface leading-tight">
                  Same-Day Dispatch
                </span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-lg bg-surface-container">
                <span className="material-symbols-outlined text-secondary text-[18px]">
                  eco
                </span>
                <span className="text-[11px] font-semibold text-on-surface leading-tight">
                  100% Eggless Options
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Hero Media */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[540px] aspect-square rounded-3xl overflow-hidden shadow-[0_20px_45px_rgba(43,24,16,0.18)] bg-surface-container group">
              <SafeImage
                src={heroProduct.image}
                alt="Caramel Loaded Kinder Nutella Tub - Artisanal dessert tub packed with chocolate brownie chunks, rich Nutella, hazelnut spread and Kinder chocolate"
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                fallbackLabel={heroProduct.name}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent pointer-events-none" />

              {/* Top-Left Pill */}
              <div className="absolute top-4 left-4 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-lowest/95 backdrop-blur-md shadow-md text-on-surface">
                <span className="material-symbols-outlined text-secondary text-[15px]">
                  local_fire_department
                </span>
                <span className="text-[11px] font-bold">Loaded Kinder &amp; Nutella</span>
              </div>

              {/* Top-Right Pill */}
              <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-container/90 backdrop-blur-md text-surface text-[11px] font-semibold">
                <span className="material-symbols-outlined text-[14px] text-secondary-fixed">
                  workspace_premium
                </span>
                <span>Handcrafted Daily</span>
              </div>

              {/* Bottom Customer Rating Overlay Card */}
              <button
                type="button"
                onClick={() => onOpenProductModal(heroProduct)}
                className="absolute bottom-4 left-4 right-4 sm:left-6 sm:right-auto flex items-center gap-3.5 px-4 py-2.5 rounded-2xl bg-surface-container-lowest/95 backdrop-blur-md shadow-lg text-left hover:bg-surface-container-lowest transition-colors cursor-pointer"
              >
                <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed font-bold text-[18px] shrink-0">
                  ★
                </div>
                <div>
                  <p className="text-[12px] text-on-surface font-bold">
                    Caramel Loaded Kinder Nutella Tub
                  </p>
                  <p className="text-[11px] text-secondary font-semibold tabular-nums">
                    Chef&apos;s Showstopper Centerpiece • $8.50
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* LIVE BAKE-RUN COUNTDOWN STRIP */}
      <section className="w-full bg-surface-container py-3 px-4 lg:px-12 border-y border-outline-variant/30">
        <div className="max-w-[1320px] mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">
          <div className="flex items-center gap-2.5 justify-center md:justify-start">
            <span className="material-symbols-outlined text-secondary text-[18px]">
              oven_gen
            </span>
            <p className="text-[13px] text-on-surface">
              <strong className="font-semibold text-primary">
                Cloud Kitchen Dispatch:
              </strong>{' '}
              Morning batches freshly cooled &amp; cloche-sealed. Next dispatch window closes at{' '}
              <span className="font-bold text-secondary">2:00 PM</span>.
            </p>
          </div>

          <div className="flex items-center gap-2 justify-center md:justify-start">
            <span className="text-[11px] font-semibold text-on-surface-variant">
              Today&apos;s Batch Capacity:
            </span>
            <div className="w-36 h-2 rounded-full bg-surface-variant overflow-hidden">
              <div className="bg-secondary h-full rounded-full w-[82%]" />
            </div>
            <span className="text-[11px] font-bold text-secondary tabular-nums">
              82% Booked
            </span>
          </div>
        </div>
      </section>

      {/* SENSORY CRAVING CATEGORY TABS / FILTER BAR */}
      <section className="w-full py-6 px-4 lg:px-12 bg-surface scroll-mt-28" id="menu-showcase">
        <div className="max-w-[1320px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 mb-4">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-secondary font-bold">
                Handcrafted Collections
              </span>
              <h2 className="font-display text-[32px] leading-[40px] font-semibold text-primary">
                Explore Today&apos;s Fresh Bakes
              </h2>
            </div>
            <p className="text-[13px] leading-[20px] text-on-surface-variant max-w-sm">
              Authentic small-batch creations made fresh every morning. Filter by collection or assemble your custom treat box.
            </p>
          </div>

          {/* Categories Filter Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5" id="craving-filters">
            {CATEGORY_FILTERS.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className={`group text-left p-3 rounded-2xl transition-all flex flex-col justify-between cursor-pointer ${
                    isActive
                      ? 'bg-secondary text-on-secondary shadow-sm'
                      : 'bg-surface-container hover:bg-surface-container-high text-on-surface'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1 w-full">
                    <span
                      className={`material-symbols-outlined text-[20px] ${
                        isActive ? 'text-on-secondary' : 'text-secondary'
                      }`}
                    >
                      {cat.icon}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider whitespace-nowrap ${
                        isActive
                          ? 'bg-surface-container-lowest/20 text-on-secondary'
                          : cat.countStyle === 'warm'
                          ? 'bg-secondary-fixed text-on-secondary-fixed'
                          : cat.countStyle === 'sage'
                          ? 'bg-tertiary-fixed text-on-tertiary-fixed'
                          : 'bg-surface-variant text-on-surface-variant'
                      }`}
                    >
                      {cat.countLabel}
                    </span>
                  </div>
                  <span className="text-[15px] block leading-snug font-bold truncate">
                    {cat.label}
                  </span>
                  <span
                    className={`text-[11px] block truncate ${
                      isActive ? 'opacity-90' : 'text-on-surface-variant'
                    }`}
                  >
                    {cat.sublabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* COMPREHENSIVE AUTHENTIC PRODUCTS GRID */}
      <section className="w-full py-10 px-4 lg:px-12 bg-surface-container-low">
        <div className="max-w-[1320px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => {
              const qtyInBox = getProductQtyInBox(product.id);
              const singleEntry = boxItems.find(
                (i) => i.productId === product.id && i.variantId === 'single'
              );

              return (
                <article
                  key={product.id}
                  className="flex flex-col bg-surface-container-lowest rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group"
                >
                  {/* Product Image Container */}
                  <div
                    onClick={() => onOpenProductModal(product)}
                    className="relative w-full aspect-[4/3] overflow-hidden bg-surface-container cursor-pointer"
                  >
                    <SafeImage
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      fallbackLabel={product.name}
                    />
                    <span
                      className={`absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider shadow-sm ${getBadgeClasses(
                        product.badgeStyle
                      )}`}
                    >
                      {product.badge}
                    </span>
                    <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur text-secondary text-[10px] font-bold flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">
                        {product.overlayIcon}
                      </span>
                      <span>{product.overlayLabel}</span>
                    </div>
                  </div>

                  {/* Product Body */}
                  <div className="p-4 flex flex-col flex-1 justify-between gap-3">
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <button
                          type="button"
                          onClick={() => onOpenProductModal(product)}
                          className="text-left cursor-pointer hover:text-secondary transition-colors"
                        >
                          <h3 className="font-display text-[20px] leading-[26px] font-semibold text-primary">
                            {product.name}
                          </h3>
                        </button>
                        <span className="text-[17px] font-bold text-secondary shrink-0 tabular-nums">
                          {product.priceLabel ?? `$${product.price.toFixed(2)}`}
                        </span>
                      </div>
                      <p className="text-[13px] leading-[20px] text-on-surface-variant">
                        {product.description}
                      </p>
                    </div>

                    <div className="pt-2">
                      <div className="flex items-center justify-between text-[11px] font-semibold text-on-surface-variant mb-3">
                        <span
                          className={`flex items-center gap-1 ${
                            product.metaLeftAccent ? 'text-on-tertiary-container' : ''
                          }`}
                        >
                          <span className="material-symbols-outlined text-[14px]">
                            {product.metaLeftIcon}
                          </span>
                          <span>{product.metaLeftText}</span>
                        </span>
                        <span className="text-secondary font-semibold">
                          {product.metaRightText}
                        </span>
                      </div>

                      {qtyInBox > 0 && singleEntry ? (
                        <div className="flex items-center gap-2">
                          <div className="flex items-center justify-between flex-1 py-1.5 px-2 rounded-full bg-secondary-fixed text-on-secondary-fixed">
                            <button
                              type="button"
                              aria-label={`Decrease quantity of ${product.name}`}
                              onClick={() =>
                                onUpdateQuantity(product.id, singleEntry.variantId, -1)
                              }
                              className="w-8 h-8 rounded-full bg-surface-container-lowest text-primary flex items-center justify-center hover:bg-secondary hover:text-on-secondary transition-colors cursor-pointer"
                            >
                              <span className="material-symbols-outlined text-[18px]">
                                remove
                              </span>
                            </button>
                            <span className="text-[12px] font-bold tabular-nums px-2">
                              {qtyInBox} in Craving Box
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase quantity of ${product.name}`}
                              onClick={() =>
                                onUpdateQuantity(product.id, singleEntry.variantId, 1)
                              }
                              className="w-8 h-8 rounded-full bg-secondary text-on-secondary flex items-center justify-center hover:bg-on-secondary-container transition-colors cursor-pointer"
                            >
                              <span className="material-symbols-outlined text-[18px]">
                                add
                              </span>
                            </button>
                          </div>
                          {product.variants && (
                            <button
                              type="button"
                              onClick={() => onOpenProductModal(product)}
                              className="px-3.5 py-2.5 rounded-full bg-surface-container hover:bg-surface-container-high text-primary text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap"
                            >
                              Packs
                            </button>
                          )}
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onAddToBox(product)}
                            className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-surface-container hover:bg-secondary hover:text-on-secondary transition-all text-[12px] text-primary font-bold active:scale-[0.98] cursor-pointer whitespace-nowrap"
                          >
                            <span className="material-symbols-outlined text-[18px]">add</span>
                            <span>Add to Craving Box</span>
                          </button>
                          {product.variants && (
                            <button
                              type="button"
                              onClick={() => onOpenProductModal(product)}
                              className="px-3.5 py-3 rounded-full bg-surface-container-high hover:bg-primary-container hover:text-surface text-primary text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap"
                            >
                              Packs
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Custom Box Banner */}
          <div className="mt-10 p-5 md:p-6 rounded-3xl bg-primary-container text-surface flex flex-col md:flex-row items-center justify-between gap-4 shadow-xl">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed shrink-0">
                <span className="material-symbols-outlined text-[32px]">
                  inventory_2
                </span>
              </div>
              <div>
                <h4 className="font-display text-[20px] font-semibold text-surface">
                  Curate a &ldquo;Bespoke Craving Box&rdquo; of 4 or 6
                </h4>
                <p className="text-[13px] leading-[20px] text-on-primary-container">
                  Mix your favorite fudgy brownies, cookie dips, tiramisu tubs, and cloche cupcakes with luxury ribbon presentation.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={onOpenBoxBuilder}
                className="px-6 py-3 rounded-full bg-secondary text-on-secondary text-[12px] font-bold shadow-md hover:bg-on-secondary-container transition-all cursor-pointer whitespace-nowrap"
              >
                Build Custom Box
              </button>
              <a
                href={whatsAppHref}
                rel="noopener noreferrer"
                target="_blank"
                className="px-5 py-3 rounded-full bg-surface/10 hover:bg-surface/20 text-surface text-[12px] font-semibold transition-all whitespace-nowrap"
              >
                WhatsApp Order
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PACKAGING & DISPATCH HIGHLIGHTS SECTION */}
      <section
        className="w-full py-12 px-4 lg:px-12 bg-surface scroll-mt-28"
        id="packaging-dispatch"
      >
        <div className="max-w-[1320px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-[10px] uppercase tracking-widest text-secondary font-bold">
              Uncompromising Quality &amp; Care
            </span>
            <h2 className="font-display text-[34px] lg:text-[40px] leading-[48px] font-semibold text-primary mt-1">
              Boutique Packaging &amp; Fresh Dispatch
            </h2>
            <p className="text-[15px] leading-[24px] text-on-surface-variant mt-2">
              From our ovens to your doorstep, every single treat is protected by our signature tamper-evident dome pods and eco-chic thermal boxes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Pillar 1 */}
            <div className="p-6 rounded-3xl bg-surface-container flex flex-col items-start gap-2.5 hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 rounded-2xl bg-primary text-on-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]">verified</span>
              </div>
              <h3 className="font-display text-[20px] font-semibold text-primary">
                Crystal Cloche Dome Pods
              </h3>
              <p className="text-[13px] leading-[20px] text-on-surface-variant">
                Every cupcake and individual brownie slice is sealed in its own individual crystal-clear cloche dome. Zero frosting damage during delivery, guaranteed.
              </p>
              <div className="mt-auto pt-2 flex items-center gap-1.5 text-secondary text-[11px] font-semibold">
                <span className="material-symbols-outlined text-[16px]">lock</span>
                <span>Tamper-evident &amp; pristine finish</span>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="p-6 rounded-3xl bg-surface-container flex flex-col items-start gap-2.5 hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 rounded-2xl bg-secondary text-on-secondary flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]">oven_gen</span>
              </div>
              <h3 className="font-display text-[20px] font-semibold text-primary">
                Dawn Small-Batch Baking
              </h3>
              <p className="text-[13px] leading-[20px] text-on-surface-variant">
                We don&apos;t hold frozen stock. Batches are mixed and baked fresh every dawn using European butter, real vanilla beans, and 70% dark Belgian couverture.
              </p>
              <div className="mt-auto pt-2 flex items-center gap-1.5 text-secondary text-[11px] font-semibold">
                <span className="material-symbols-outlined text-[16px]">scale</span>
                <span>Pure small-batch authenticity</span>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="p-6 rounded-3xl bg-surface-container flex flex-col items-start gap-2.5 hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 rounded-2xl bg-tertiary-container text-on-tertiary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]">moped</span>
              </div>
              <h3 className="font-display text-[20px] font-semibold text-primary">
                Same-Day Dispatch Slots
              </h3>
              <p className="text-[13px] leading-[20px] text-on-surface-variant">
                Order before 2:00 PM for same-day evening delivery across the city. Shipped in thermal insulated Kraft cartons with direct GPS door courier tracking.
              </p>
              <div className="mt-auto pt-2 flex items-center gap-1.5 text-secondary text-[11px] font-semibold">
                <span className="material-symbols-outlined text-[16px]">near_me</span>
                <span>Afternoon &amp; evening delivery slots</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMMUNITY LOVE & AUTHENTIC KITCHEN GALLERY */}
      <section className="w-full py-12 px-4 lg:px-12 bg-surface-container">
        <div className="max-w-[1320px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6">
            <div>
              <div className="flex items-center gap-2 text-secondary font-semibold text-[12px] mb-1">
                <span className="material-symbols-outlined text-[18px]">favorite</span>
                <span>Authentic Kitchen Moments</span>
              </div>
              <h2 className="font-display text-[34px] lg:text-[40px] leading-[48px] font-semibold text-primary">
                Straight from Our Oven to You
              </h2>
            </div>
            <a
              href="https://instagram.com/neeves_bakehouse"
              rel="noopener noreferrer"
              target="_blank"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-container-lowest hover:bg-surface text-on-surface text-[12px] font-semibold transition-colors shadow-sm self-start md:self-auto"
            >
              <span className="material-symbols-outlined text-secondary text-[18px]">
                photo_camera
              </span>
              <span>Follow @neeves_bakehouse</span>
            </a>
          </div>

          {/* Authentic Visual Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            {/* Customer Testimonial Card */}
            <div className="md:col-span-5 p-6 rounded-3xl bg-secondary-fixed text-on-secondary-fixed flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex items-center gap-1 text-secondary mb-3">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <span
                      key={star}
                      className="material-symbols-outlined text-[20px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                  ))}
                </div>
                <p className="font-display text-[22px] lg:text-[24px] leading-[32px] font-semibold text-primary italic">
                  &ldquo;The Kinder Nutella Tub was an absolute revelation! Packed with so much chocolate, perfectly fudgy brownie bits, and the crystal cloche cupcakes arrived in 100% pristine condition.&rdquo;
                </p>
              </div>
              <div className="pt-6 mt-6 flex items-center justify-between border-t border-on-secondary-fixed/10">
                <div>
                  <p className="text-[18px] font-bold text-primary">Ananya &amp; Rohan S.</p>
                  <p className="text-[11px] font-semibold text-on-secondary-fixed-variant">
                    Regular Cloud Bakery Customers
                  </p>
                </div>
                <span className="material-symbols-outlined text-secondary text-[28px]">
                  format_quote
                </span>
              </div>
            </div>

            {/* Authentic Photos Mosaic */}
            <div className="md:col-span-7 grid grid-cols-2 gap-3">
              {KITCHEN_GALLERY.map((item) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => {
                    onSelectCategory(item.category);
                    document
                      .getElementById('menu-showcase')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="relative group rounded-2xl overflow-hidden aspect-square bg-surface-container-lowest shadow-sm cursor-pointer text-left"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    fallbackLabel={item.title}
                  />
                  <div className="absolute inset-0 bg-primary/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-surface gap-1.5 text-[12px] font-semibold">
                    <span className="material-symbols-outlined text-[18px]">
                      favorite
                    </span>
                    <span>{item.title}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STICKY BOTTOM QUICK CRAVING BOX TRAY */}
      <aside className="fixed bottom-4 left-4 right-4 max-w-xl mx-auto z-40 bg-primary-container text-surface rounded-full shadow-[0_16px_36px_rgba(43,24,16,0.35)] px-4 py-2.5 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onOpenDrawer}
          className="flex items-center gap-3 text-left min-w-0 cursor-pointer"
        >
          <div className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center text-on-secondary shrink-0">
            <span className="material-symbols-outlined text-[18px]">shopping_bag</span>
          </div>
          <div className="min-w-0">
            <p className="text-[12px] font-bold text-surface truncate">
              {totalTreats === 0
                ? 'Your Craving Box is Empty'
                : `Your Craving Box (${totalTreats} ${totalTreats === 1 ? 'treat' : 'treats'})`}
            </p>
            <p className="text-[11px] text-on-primary-container truncate tabular-nums">
              {totalTreats === 0
                ? 'Tap any authentic bake to add'
                : `Total: $${subtotal.toFixed(2)} • Same-day dispatch ready`}
            </p>
          </div>
        </button>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={whatsAppHref}
            rel="noopener noreferrer"
            target="_blank"
            aria-label="Order via WhatsApp"
            className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface/10 hover:bg-surface/20 text-secondary-fixed transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">chat</span>
          </a>
          <button
            type="button"
            onClick={totalTreats > 0 ? onGoToCheckout : onOpenBoxBuilder}
            className="px-4 py-2 rounded-full bg-secondary hover:bg-on-secondary-container text-on-secondary text-[12px] font-bold transition-colors cursor-pointer whitespace-nowrap"
          >
            {totalTreats > 0 ? 'Direct Checkout' : 'Build Box'}
          </button>
        </div>
      </aside>
    </div>
  );
};
