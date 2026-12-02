import React, { useState } from 'react';
import { LOGO_URL } from '../data/bakeryData';
import { SafeImage } from './SafeImage';

interface FooterProps {
  onOpenAllergenGuide: () => void;
  onShowToast: (message: string) => void;
  onBuildWhatsAppMessage: () => string;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenAllergenGuide,
  onShowToast,
  onBuildWhatsAppMessage,
}) => {
  const [vipEmail, setVipEmail] = useState('');
  const [joined, setJoined] = useState(false);

  const handleJoinVip = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = vipEmail.trim();
    if (!trimmed || !trimmed.includes('@')) {
      onShowToast('Please enter a valid email address for weekend drops.');
      return;
    }
    setJoined(true);
    setVipEmail('');
    onShowToast("You're on the Secret Weekend Drops VIP list!");
  };

  return (
    <footer className="w-full bg-primary-container text-inverse-on-surface mt-auto">
      <div className="max-w-[1320px] mx-auto px-4 lg:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {/* Column 1: Brand Story */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <SafeImage
                src={LOGO_URL}
                alt="Neeve's Bakehouse Logo"
                className="h-9 w-9 object-contain rounded-md"
                fallbackLabel="NB"
              />
              <span className="font-display text-[20px] font-semibold text-surface">
                Neeve&apos;s Bakehouse
              </span>
            </div>
            <p className="text-[13px] leading-5 text-on-primary-container">
              Artisanal cloud kitchen bakes crafted in small batches. Made with Belgian couverture, slow-churned European butter, and delivered fresh across the city in tamper-evident crystal cloche pods.
            </p>
            <div className="flex items-center gap-2 pt-2">
              <span className="material-symbols-outlined text-secondary-fixed text-[18px]">
                eco
              </span>
              <span className="text-[11px] font-bold tracking-wide text-secondary-fixed">
                100% Pure Vegetarian &amp; Eggless kitchen options
              </span>
            </div>
          </div>

          {/* Column 2: How Cloud Ordering Works */}
          <div className="space-y-3">
            <h4 className="font-display text-[20px] font-semibold text-surface">
              How Cloud Ordering Works
            </h4>
            <ol className="space-y-1.5 text-[13px] leading-5 text-on-primary-container">
              <li className="flex items-start gap-2">
                <span className="font-bold text-secondary-fixed">1.</span>
                <span>Select your authentic bakes from daily limited runs</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-bold text-secondary-fixed">2.</span>
                <span>Choose an afternoon or evening dispatch slot</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-bold text-secondary-fixed">3.</span>
                <span>Sealed cloche pods delivered damage-free to your door</span>
              </li>
            </ol>
            <div className="pt-2">
              <a
                href={onBuildWhatsAppMessage()}
                rel="noopener noreferrer"
                target="_blank"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-on-secondary text-[12px] font-semibold tracking-wide hover:bg-on-secondary-container transition-all whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[16px]">chat</span>
                <span>WhatsApp Direct Order</span>
              </a>
            </div>
          </div>

          {/* Column 3: Bakery Hours & Slots */}
          <div className="space-y-3">
            <h4 className="font-display text-[20px] font-semibold text-surface">
              Bakery Hours &amp; Slots
            </h4>
            <div className="space-y-1 text-[13px] leading-5 text-on-primary-container">
              <p>
                <span className="text-surface font-semibold">Daily Kitchen Bake:</span> 8:00 AM – 7:00 PM
              </p>
              <p>
                <span className="text-surface font-semibold">Dispatch Runs:</span> 1:00 PM &amp; 6:00 PM
              </p>
              <p className="text-[11px] font-semibold text-secondary-fixed-dim pt-1">
                Freshness guarantee: Baked same-day, never frozen
              </p>
            </div>
            <div className="pt-2">
              <p className="text-[11px] text-on-primary-container">
                Follow along on Instagram:{' '}
                <a
                  href="https://instagram.com/neeves_bakehouse"
                  rel="noopener noreferrer"
                  target="_blank"
                  className="text-secondary-fixed font-semibold hover:underline"
                >
                  @neeves_bakehouse
                </a>
              </p>
            </div>
          </div>

          {/* Column 4: Secret Weekend Drops */}
          <div className="space-y-3">
            <h4 className="font-display text-[20px] font-semibold text-surface">
              Secret Weekend Drops
            </h4>
            <p className="text-[13px] leading-5 text-on-primary-container">
              Join our VIP list for secret off-menu treat drops and limited holiday dessert batch alerts.
            </p>
            {joined ? (
              <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-inverse-surface text-secondary-fixed text-[12px] font-semibold">
                <span className="material-symbols-outlined text-[18px]">check_circle</span>
                <span>VIP alert active — watch your inbox Friday!</span>
              </div>
            ) : (
              <form onSubmit={handleJoinVip} className="flex items-center gap-2 pt-1">
                <input
                  type="email"
                  value={vipEmail}
                  onChange={(e) => setVipEmail(e.target.value)}
                  placeholder="Your email address..."
                  aria-label="Email address for VIP weekend drops"
                  className="w-full px-3 py-2 rounded-lg bg-inverse-surface text-surface placeholder:text-on-surface-variant text-[13px] border-0 focus:outline-none focus:ring-1 focus:ring-secondary"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-secondary text-on-secondary text-[12px] font-semibold whitespace-nowrap hover:bg-on-secondary-container transition-all cursor-pointer"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-inverse-surface/40 pt-4 flex flex-col md:flex-row items-center justify-between gap-3 text-[11px] font-semibold text-on-primary-container">
          <p>© 2026 Neeve&apos;s Bakehouse Cloud Kitchen Co. All handcrafted rights reserved.</p>
          <div className="flex items-center gap-4">
            <a
              href="https://instagram.com/neeves_bakehouse"
              rel="noopener noreferrer"
              target="_blank"
              className="hover:text-surface transition-colors"
            >
              Instagram
            </a>
            <a
              href={onBuildWhatsAppMessage()}
              rel="noopener noreferrer"
              target="_blank"
              className="hover:text-surface transition-colors"
            >
              WhatsApp Kitchen
            </a>
            <button
              type="button"
              onClick={onOpenAllergenGuide}
              className="hover:text-surface transition-colors cursor-pointer"
            >
              Dietary &amp; Allergen Guide
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
