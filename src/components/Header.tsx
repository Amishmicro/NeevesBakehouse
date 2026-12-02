import React from 'react';
import { CategoryId, LOGO_URL } from '../data/bakeryData';
import { SafeImage } from './SafeImage';

interface HeaderProps {
  activeView: 'menu' | 'checkout';
  activeCategory: CategoryId;
  totalItems: number;
  onNavigateView: (view: 'menu' | 'checkout') => void;
  onSelectCategoryAndScroll: (category: CategoryId) => void;
  onScrollToSection: (sectionId: string) => void;
  onOpenDrawer: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeView,
  activeCategory,
  totalItems,
  onNavigateView,
  onSelectCategoryAndScroll,
  onScrollToSection,
  onOpenDrawer,
}) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/90 backdrop-blur-md shadow-[0_4px_20px_-4px_rgba(43,24,16,0.06)]">
      {/* Slim Announcement Strip */}
      <div className="bg-primary-container text-surface px-5 lg:px-12 py-2 text-center text-[10px] font-bold tracking-wider flex items-center justify-center gap-2">
        <span className="material-symbols-outlined text-[14px] text-secondary-fixed shrink-0">
          local_fire_department
        </span>
        <span className="truncate">
          Fresh batches baking daily in small quantities • Order before 2 PM for same-day evening dispatch • Delivery across the city • 100% Eggless options available
        </span>
      </div>

      {/* Main 3-Zone Navigation Bar */}
      <div className="h-20 w-full max-w-[1320px] mx-auto px-4 lg:px-6 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Logo & Wordmark */}
        <div className="flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={() => {
              onNavigateView('menu');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-secondary rounded-lg"
          >
            <SafeImage
              src={LOGO_URL}
              alt="Neeve's Bakehouse Logo"
              className="h-9 w-9 object-contain rounded-md"
              fallbackLabel="NB"
            />
            <span className="font-display text-[20px] font-semibold text-primary tracking-tight whitespace-nowrap shrink-0">
              Neeve&apos;s Bakehouse
            </span>
          </button>
        </div>

        {/* Zone 2: Primary Navigation Links */}
        <nav className="hidden xl:flex items-center gap-6">
          <button
            type="button"
            onClick={() => onSelectCategoryAndScroll('all')}
            className={`text-[14px] font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeView === 'menu' && activeCategory === 'all'
                ? 'text-secondary font-bold underline decoration-2 underline-offset-8'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Daily Fresh Menu
          </button>
          <button
            type="button"
            onClick={() => onSelectCategoryAndScroll('tubs')}
            className={`text-[14px] font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeView === 'menu' && activeCategory === 'tubs'
                ? 'text-secondary font-bold underline decoration-2 underline-offset-8'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Dessert Tubs
          </button>
          <button
            type="button"
            onClick={() => onSelectCategoryAndScroll('brownies')}
            className={`text-[14px] font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeView === 'menu' && activeCategory === 'brownies'
                ? 'text-secondary font-bold underline decoration-2 underline-offset-8'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Fudgy Brownies
          </button>
          <button
            type="button"
            onClick={() => onSelectCategoryAndScroll('cupcakes')}
            className={`text-[14px] font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeView === 'menu' && activeCategory === 'cupcakes'
                ? 'text-secondary font-bold underline decoration-2 underline-offset-8'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Cupcakes
          </button>
          <button
            type="button"
            onClick={() => onScrollToSection('packaging-dispatch')}
            className="text-[14px] font-semibold tracking-wide whitespace-nowrap shrink-0 text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
          >
            Boutique Packaging
          </button>
        </nav>

        {/* Zone 3: Location Marker, Instagram & Craving Box / Checkout Primary Action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container text-on-surface text-[10px] font-bold tracking-wider whitespace-nowrap shrink-0">
            <span className="material-symbols-outlined text-[16px] text-secondary">
              location_on
            </span>
            <span>Delivering across the city</span>
          </div>

          <a
            aria-label="Visit Instagram"
            href="https://instagram.com/neeves_bakehouse"
            rel="noopener noreferrer"
            target="_blank"
            className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]">photo_camera</span>
          </a>

          {activeView === 'menu' ? (
            <button
              type="button"
              onClick={onOpenDrawer}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-on-secondary shadow-[0_4px_14px_rgba(217,130,43,0.3)] hover:bg-on-secondary-container transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-[18px]">shopping_bag</span>
              <span className="text-[12px] font-bold tracking-wide tabular-nums">
                Craving Box ({totalItems})
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigateView('menu')}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary-container text-surface hover:bg-surface-variant hover:text-on-surface transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-[18px]">arrow_back</span>
              <span className="text-[12px] font-bold tracking-wide">Back to Menu</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
