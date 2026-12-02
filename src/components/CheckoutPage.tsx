import React, { useEffect, useState } from 'react';
import { CravingBoxItem, VOUCHERS } from '../data/bakeryData';
import { SafeImage } from './SafeImage';

interface CheckoutPageProps {
  boxItems: CravingBoxItem[];
  appliedVoucherCode: string;
  onApplyVoucher: (code: string) => { ok: boolean; message: string };
  onRemoveVoucher: () => void;
  onUpdateQuantity: (productId: string, variantId: string, delta: number) => void;
  onLoadSignatureBox: () => void;
  onBackToMenu: () => void;
  onShowToast: (message: string) => void;
  onOrderConfirmedReset: () => void;
}

type PaymentMethod = 'card' | 'oneclick' | 'upi';
type DispatchSlot = 'afternoon' | 'evening';

interface ConfirmedOrder {
  orderNumber: string;
  recipientName: string;
  address: string;
  postalCode: string;
  slotLabel: string;
  paymentLabel: string;
  giftNote: string;
  items: CravingBoxItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  boxItems,
  appliedVoucherCode,
  onApplyVoucher,
  onRemoveVoucher,
  onUpdateQuantity,
  onLoadSignatureBox,
  onBackToMenu,
  onShowToast,
  onOrderConfirmedReset,
}) => {
  // Delivery & Guest state
  const [recipientName, setRecipientName] = useState('Eleanor St. Clair');
  const [phone, setPhone] = useState('+1 (415) 882-9014');
  const [email, setEmail] = useState('eleanor.stclair@luxurycraves.com');
  const [address, setAddress] = useState('384 Bellevue Promenade, Penthouse 6B');
  const [instructions, setInstructions] = useState(
    'Keycode #9021 - Please hand directly to concierge'
  );
  const [postalCode, setPostalCode] = useState('94109');
  const [dispatchSlot, setDispatchSlot] = useState<DispatchSlot>('afternoon');
  const [fragileCloche, setFragileCloche] = useState(true);
  const [giftNote, setGiftNote] = useState(
    'To Julianne: The sweetest celebration for the sweetest friend! Savor the warm Kinder tub first. Happy Birthday!'
  );

  // Payment state
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 8842');
  const [cardExpiry, setCardExpiry] = useState('09 / 28');
  const [cardCvc, setCardCvc] = useState('842');
  const [cardHolder, setCardHolder] = useState('Eleanor St. Clair');
  const [upiId, setUpiId] = useState('');
  const [upiVerified, setUpiVerified] = useState(false);

  // Voucher input state
  const [voucherInput, setVoucherInput] = useState(appliedVoucherCode || 'DAWNBATCH');
  const [voucherFeedback, setVoucherFeedback] = useState<string | null>(null);

  // Countdown timer state (starts at 18:42)
  const [secondsLeft, setSecondsLeft] = useState(18 * 60 + 42);
  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const formattedCountdown = `${mins}:${secs < 10 ? '0' : ''}${secs} min left`;

  const totalTreats = boxItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = boxItems.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  const activeVoucher = appliedVoucherCode ? VOUCHERS[appliedVoucherCode] : undefined;
  const discount = activeVoucher ? activeVoucher.discountAmount(subtotal) : 0;
  const deliveryFee = boxItems.length > 0 ? 3.0 : 0;
  const totalAmount = Math.max(0, subtotal - discount + deliveryFee);

  const handleVoucherSubmit = () => {
    const clean = voucherInput.trim().toUpperCase();
    if (!clean) {
      onRemoveVoucher();
      setVoucherFeedback('Voucher removed.');
      return;
    }
    const result = onApplyVoucher(clean);
    setVoucherFeedback(result.message);
    onShowToast(result.message);
  };

  const handleVerifyUpi = () => {
    const trimmed = upiId.trim();
    if (!trimmed.includes('@') || trimmed.length < 5) {
      setUpiVerified(false);
      onShowToast('Please enter a valid UPI ID (e.g. name@okbank).');
      return;
    }
    setUpiVerified(true);
    onShowToast(`Verified VPA handle: ${trimmed}`);
  };

  const handleCompletePayment = (methodOverride?: PaymentMethod) => {
    if (boxItems.length === 0) {
      onShowToast('Your Craving Box is empty. Add treats first!');
      return;
    }

    if (!recipientName.trim() || !phone.trim() || !address.trim() || !postalCode.trim()) {
      onShowToast('Please complete recipient name, phone, address, and postal code.');
      return;
    }

    const activeMethod = methodOverride ?? paymentMethod;
    if (activeMethod === 'card') {
      if (!cardNumber.trim() || !cardExpiry.trim() || !cardCvc.trim() || !cardHolder.trim()) {
        onShowToast('Please complete all card payment fields.');
        return;
      }
    }

    if (activeMethod === 'upi' && !upiVerified) {
      onShowToast('Please verify your UPI / VPA handle first.');
      return;
    }

    setIsProcessing(true);

    const snapshot: ConfirmedOrder = {
      orderNumber: `NB-${Math.floor(9000 + Math.random() * 999)}`,
      recipientName: recipientName.trim(),
      address: address.trim(),
      postalCode: postalCode.trim(),
      slotLabel:
        dispatchSlot === 'afternoon' ? '1:00 PM – 2:30 PM' : '5:00 PM – 6:30 PM',
      paymentLabel:
        activeMethod === 'card'
          ? 'Encrypted Card Payment'
          : activeMethod === 'oneclick'
          ? 'Apple Pay / Google Pay'
          : `UPI (${upiId.trim()})`,
      giftNote: giftNote.trim(),
      items: [...boxItems],
      subtotal,
      discount,
      deliveryFee,
      total: totalAmount,
    };

    window.setTimeout(() => {
      setIsProcessing(false);
      setConfirmedOrder(snapshot);
      onShowToast(`Reserved! Order #${snapshot.orderNumber} Freshly Baking`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1100);
  };

  if (confirmedOrder) {
    return (
      <div className="relative w-full max-w-[920px] mx-auto px-4 lg:px-6 py-10">
        <div className="bg-surface-container-lowest rounded-3xl shadow-lg p-6 sm:p-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-outline-variant/40">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[32px]">
                  check_circle
                </span>
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
                  Cloche Reservation Confirmed
                </span>
                <h1 className="font-display text-[28px] sm:text-[32px] font-semibold text-primary leading-tight">
                  Order #{confirmedOrder.orderNumber} Freshly Baking
                </h1>
              </div>
            </div>
            <span className="px-4 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[12px] font-bold self-start sm:self-auto">
              Slot: {confirmedOrder.slotLabel}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-4 rounded-2xl bg-surface-container-low space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                Courier Dispatch Destination
              </p>
              <p className="text-[15px] font-bold text-primary">
                {confirmedOrder.recipientName}
              </p>
              <p className="text-[13px] text-on-surface-variant">
                {confirmedOrder.address}, {confirmedOrder.postalCode}
              </p>
              <p className="text-[12px] text-on-surface-variant">
                Payment: {confirmedOrder.paymentLabel}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-surface-container-low space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                Handwritten Calligraphy Card
              </p>
              <p className="text-[13px] italic text-primary leading-relaxed">
                {confirmedOrder.giftNote
                  ? `"${confirmedOrder.giftNote}"`
                  : 'No gift note included.'}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-[20px] font-semibold text-primary">
              Reserved Treats ({confirmedOrder.items.reduce((s, i) => s + i.quantity, 0)}{' '}
              bakes)
            </h2>
            <div className="space-y-2.5">
              {confirmedOrder.items.map((item) => (
                <div
                  key={`${item.productId}-${item.variantId}`}
                  className="flex items-center justify-between gap-3 p-3 rounded-xl bg-surface-container-low"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 rounded-lg object-cover shrink-0"
                      fallbackLabel={item.shortName}
                    />
                    <div className="min-w-0">
                      <p className="text-[14px] font-bold text-primary truncate">
                        {item.shortName} × {item.quantity}
                      </p>
                      <p className="text-[11px] text-on-surface-variant">
                        {item.eggless ? '100% Eggless' : 'Classic Bake'} • {item.unitLabel}
                      </p>
                    </div>
                  </div>
                  <span className="text-[14px] font-bold text-primary tabular-nums shrink-0">
                    ${(item.unitPrice * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-surface-container space-y-2 text-[13px]">
            <div className="flex justify-between">
              <span className="text-on-surface-variant">Subtotal</span>
              <span className="font-semibold tabular-nums">
                ${confirmedOrder.subtotal.toFixed(2)}
              </span>
            </div>
            {confirmedOrder.discount > 0 && (
              <div className="flex justify-between text-secondary font-semibold">
                <span>Batch Voucher Discount</span>
                <span className="tabular-nums">-${confirmedOrder.discount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-on-surface-variant">Chilled Courier Delivery</span>
              <span className="font-semibold tabular-nums">
                ${confirmedOrder.deliveryFee.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-outline-variant/40 text-[16px] font-bold text-primary">
              <span>Total Paid</span>
              <span className="text-secondary tabular-nums">
                ${confirmedOrder.total.toFixed(2)} USD
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setConfirmedOrder(null);
                onBackToMenu();
              }}
              className="px-6 py-3 rounded-full bg-secondary hover:bg-on-secondary-container text-on-secondary text-[13px] font-bold transition-colors cursor-pointer"
            >
              Back to Daily Fresh Menu
            </button>
            <button
              type="button"
              onClick={() => {
                setConfirmedOrder(null);
                onOrderConfirmedReset();
                onBackToMenu();
              }}
              className="px-5 py-3 rounded-full bg-surface-container hover:bg-surface-container-high text-primary text-[13px] font-semibold transition-colors cursor-pointer"
            >
              Start a Fresh Craving Box
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full max-w-[1320px] mx-auto px-4 lg:px-6 pb-12">
      {/* Decorative Ambient Warm Glow */}
      <div className="absolute -top-24 left-1/3 w-96 h-96 bg-secondary-container/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/2 -right-20 w-80 h-80 bg-primary-container/5 rounded-full blur-2xl pointer-events-none -z-10" />

      {/* STEPPER CONTEXT HEADER & COUNTDOWN BANNER */}
      <section className="pt-4 pb-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-surface-container-low px-6 py-4 rounded-xl shadow-sm">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={onBackToMenu}
              className="flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer"
            >
              <span className="w-8 h-8 rounded-full bg-surface-container text-on-surface-variant flex items-center justify-center">
                <span className="material-symbols-outlined text-[16px]">check</span>
              </span>
              <span className="text-[12px] font-semibold text-on-surface-variant line-through opacity-70">
                1. Craving Box Review
              </span>
            </button>

            <span className="material-symbols-outlined text-[14px] text-outline-variant">
              chevron_right
            </span>

            <span className="w-8 h-8 rounded-full bg-secondary text-on-secondary flex items-center justify-center text-[12px] font-bold shadow-sm">
              2
            </span>
            <span className="text-[12px] text-secondary font-bold tracking-wide">
              2. Delivery &amp; Dispatch Slot
            </span>

            <span className="material-symbols-outlined text-[14px] text-outline-variant">
              chevron_right
            </span>

            <span className="w-8 h-8 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center text-[12px] font-semibold">
              3
            </span>
            <span className="text-[12px] text-on-surface font-semibold">
              3. Payment Confirmation
            </span>
          </div>

          <div className="inline-flex items-center gap-2 self-start md:self-auto px-3.5 py-1.5 rounded-full bg-surface-container-highest text-on-surface">
            <span className="material-symbols-outlined text-[14px] text-secondary">
              bolt
            </span>
            <span className="text-[10px] uppercase tracking-wider text-secondary font-bold">
              Direct Kitchen Checkout
            </span>
          </div>
        </div>

        {/* Dispatch Timer Banner */}
        <div className="bg-primary-container text-surface px-5 py-3.5 rounded-xl shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-surface/10 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-secondary-fixed text-[18px]">
                skillet
              </span>
            </div>
            <div>
              <p className="font-display text-[20px] leading-tight font-semibold text-surface">
                Dispatch Slot Reserved for Morning Batch
              </p>
              <p className="text-[13px] text-on-primary-container">
                Fresh small-batch baking cut-off at 2:00 PM today. Orders bake in fresh rotation.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-surface/10 px-4 py-2 rounded-full shrink-0 self-start sm:self-auto">
            <span className="material-symbols-outlined text-secondary-fixed text-[16px]">
              schedule
            </span>
            <span className="text-[12px] text-surface font-bold tracking-wider tabular-nums">
              {formattedCountdown}
            </span>
          </div>
        </div>
      </section>

      {/* MAIN TWO-COLUMN LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: Dispatch Information & Direct Payment */}
        <div className="lg:col-span-7 space-y-6">
          {/* SECTION 1: Customer Contact & Dispatch Information */}
          <div className="bg-surface-container-lowest p-6 sm:p-8 rounded-xl shadow-sm space-y-6">
            <div className="flex items-center justify-between pb-2">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center font-bold text-[12px]">
                  1
                </span>
                <div>
                  <h2 className="font-display text-[24px] leading-[32px] font-semibold text-primary">
                    Guest &amp; Delivery Details
                  </h2>
                  <p className="text-[13px] text-on-surface-variant">
                    Where our couriers should deliver your cloche-sealed delights
                  </p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant text-[10px] font-bold">
                Step 1 of 2
              </span>
            </div>

            {/* Contact Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2 space-y-1.5">
                <label
                  htmlFor="cust-name"
                  className="text-[12px] font-semibold text-on-surface-variant block"
                >
                  Full Recipient Name
                </label>
                <input
                  id="cust-name"
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="Lady Madeleine Vance"
                  className="w-full px-4 py-3 rounded-lg bg-surface-container-low text-on-surface text-[15px] focus:bg-surface-container-lowest focus:outline-2 focus:outline-secondary transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="cust-phone"
                  className="text-[12px] font-semibold text-on-surface-variant block"
                >
                  Mobile Phone (SMS Slot Updates)
                </label>
                <div className="relative">
                  <input
                    id="cust-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (555) 019-2834"
                    className="w-full pl-11 pr-4 py-3 rounded-lg bg-surface-container-low text-on-surface text-[15px] focus:bg-surface-container-lowest focus:outline-2 focus:outline-secondary transition-all"
                  />
                  <span className="material-symbols-outlined absolute left-3.5 top-3.5 text-on-surface-variant text-[18px]">
                    call
                  </span>
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="cust-email"
                  className="text-[12px] font-semibold text-on-surface-variant block"
                >
                  Email Receipt &amp; Dispatch Tracking
                </label>
                <div className="relative">
                  <input
                    id="cust-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="eleanor@atelier.com"
                    className="w-full pl-11 pr-4 py-3 rounded-lg bg-surface-container-low text-on-surface text-[15px] focus:bg-surface-container-lowest focus:outline-2 focus:outline-secondary transition-all"
                  />
                  <span className="material-symbols-outlined absolute left-3.5 top-3.5 text-on-surface-variant text-[18px]">
                    mail
                  </span>
                </div>
              </div>
            </div>

            {/* Street Address */}
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="cust-address"
                  className="text-[12px] font-semibold text-on-surface-variant block"
                >
                  Street Address, Residence or Suite
                </label>
                <input
                  id="cust-address"
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="e.g. 742 Evergreen Terrace, Apt 4B"
                  className="w-full px-4 py-3 rounded-lg bg-surface-container-low text-on-surface text-[15px] focus:bg-surface-container-lowest focus:outline-2 focus:outline-secondary transition-all"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="cust-instructions"
                    className="text-[12px] font-semibold text-on-surface-variant block"
                  >
                    Doorstep Gate Code / Handover Note
                  </label>
                  <input
                    id="cust-instructions"
                    type="text"
                    value={instructions}
                    onChange={(e) => setInstructions(e.target.value)}
                    placeholder="Ring concierge or key code #4102"
                    className="w-full px-4 py-3 rounded-lg bg-surface-container-low text-on-surface text-[15px] focus:bg-surface-container-lowest focus:outline-2 focus:outline-secondary transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="cust-zip"
                    className="text-[12px] font-semibold text-on-surface-variant block"
                  >
                    Postal Code
                  </label>
                  <input
                    id="cust-zip"
                    type="text"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="94109"
                    className="w-full px-4 py-3 rounded-lg bg-surface-container-low text-on-surface text-[15px] tabular-nums focus:bg-surface-container-lowest focus:outline-2 focus:outline-secondary transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Dispatch Window Selectors */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <span className="text-[12px] text-on-surface font-bold uppercase tracking-wider">
                  Choose Dispatch Window
                </span>
                <span className="text-[11px] text-secondary font-semibold">
                  Baked fresh 45 mins prior
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Afternoon Slot */}
                <button
                  type="button"
                  onClick={() => setDispatchSlot('afternoon')}
                  className={`text-left cursor-pointer relative flex flex-col p-4 rounded-xl transition-all ${
                    dispatchSlot === 'afternoon'
                      ? 'bg-surface-container-high ring-2 ring-secondary/40'
                      : 'bg-surface-container-low opacity-80 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2 w-full">
                    <span className="font-display text-[20px] font-semibold text-primary tabular-nums">
                      1:00 PM – 2:30 PM
                    </span>
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center ${
                        dispatchSlot === 'afternoon'
                          ? 'bg-secondary text-on-secondary'
                          : 'bg-surface-container text-on-surface-variant'
                      }`}
                    >
                      <span
                        className={`material-symbols-outlined text-[14px] ${
                          dispatchSlot === 'afternoon' ? 'opacity-100' : 'opacity-0'
                        }`}
                      >
                        check
                      </span>
                    </span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[13px] text-on-surface-variant">
                      Dawn-Bake Run • Cooled to perfection
                    </p>
                    <p className="text-[11px] text-secondary font-bold pt-1">
                      {dispatchSlot === 'afternoon'
                        ? 'Reserved for you'
                        : 'Same-day afternoon delivery'}
                    </p>
                  </div>
                </button>

                {/* Evening Golden Hour Slot */}
                <button
                  type="button"
                  onClick={() => setDispatchSlot('evening')}
                  className={`text-left cursor-pointer relative flex flex-col p-4 rounded-xl transition-all ${
                    dispatchSlot === 'evening'
                      ? 'bg-surface-container-high ring-2 ring-secondary/40'
                      : 'bg-surface-container-low opacity-80 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2 w-full">
                    <span className="font-display text-[20px] font-semibold text-primary tabular-nums">
                      5:00 PM – 6:30 PM
                    </span>
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center ${
                        dispatchSlot === 'evening'
                          ? 'bg-secondary text-on-secondary'
                          : 'bg-surface-container text-on-surface-variant'
                      }`}
                    >
                      <span
                        className={`material-symbols-outlined text-[14px] ${
                          dispatchSlot === 'evening' ? 'opacity-100' : 'opacity-0'
                        }`}
                      >
                        check
                      </span>
                    </span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[13px] text-on-surface-variant">
                      Golden Hour Run • Warm cloche handoff
                    </p>
                    <p className="text-[11px] text-on-surface-variant font-semibold pt-1">
                      {dispatchSlot === 'evening'
                        ? 'Reserved for you'
                        : 'Ideal for evening dessert & dinner guests'}
                    </p>
                  </div>
                </button>
              </div>
            </div>

            {/* Delicate Cloche Handling Checkbox */}
            <div className="flex items-start gap-3 p-3.5 rounded-lg bg-surface-container-low">
              <input
                id="fragile-check"
                type="checkbox"
                checked={fragileCloche}
                onChange={(e) => setFragileCloche(e.target.checked)}
                className="mt-1 rounded accent-secondary cursor-pointer"
              />
              <label
                htmlFor="fragile-check"
                className="cursor-pointer text-[13px] text-on-surface leading-tight"
              >
                <span className="font-semibold text-primary">
                  Fragile Crystal Cloche Dome pods:
                </span>{' '}
                Require temperature-shielded upright carriage and hand-delivery to door (zero tilt policy).
              </label>
            </div>

            {/* Handwritten Gift Note */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="gift-ribbon-note"
                  className="text-[12px] font-semibold text-on-surface-variant flex items-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-[16px] text-secondary">
                    redeem
                  </span>
                  <span>
                    Handwritten Calligraphy Card &amp; Cloche Ribbon Tag (Complimentary)
                  </span>
                </label>
                <span className="text-[10px] font-bold text-on-surface-variant">
                  Optional
                </span>
              </div>
              <textarea
                id="gift-ribbon-note"
                rows={2}
                value={giftNote}
                onChange={(e) => setGiftNote(e.target.value)}
                placeholder="Write a short message for the recipient (e.g., 'Happy Birthday Julianne! Warmest love, Eleanor')..."
                className="w-full px-4 py-3 rounded-lg bg-surface-container-low text-on-surface text-[15px] focus:bg-surface-container-lowest focus:outline-2 focus:outline-secondary transition-all"
              />
            </div>
          </div>

          {/* SECTION 2: Direct Payment Method */}
          <div className="bg-surface-container-lowest p-6 sm:p-8 rounded-xl shadow-sm space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center font-bold text-[12px]">
                  2
                </span>
                <div>
                  <h2 className="font-display text-[24px] leading-[32px] font-semibold text-primary">
                    Instant Payment
                  </h2>
                  <p className="text-[13px] text-on-surface-variant">
                    Direct encrypted checkout. No WhatsApp ordering needed.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-on-surface text-[10px] font-bold">
                <span className="material-symbols-outlined text-[16px] text-secondary">
                  verified_user
                </span>
                <span>256-Bit SSL Encrypted</span>
              </div>
            </div>

            {/* Payment Options Tabs */}
            <div className="grid grid-cols-3 gap-2 p-1.5 rounded-xl bg-surface-container">
              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-[12px] transition-all cursor-pointer whitespace-nowrap ${
                  paymentMethod === 'card'
                    ? 'bg-surface-container-lowest text-primary font-bold shadow-sm'
                    : 'text-on-surface-variant hover:text-primary font-medium'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-[18px] ${
                    paymentMethod === 'card' ? 'text-secondary' : ''
                  }`}
                >
                  credit_card
                </span>
                <span>Card</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('oneclick')}
                className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-[12px] transition-all cursor-pointer whitespace-nowrap ${
                  paymentMethod === 'oneclick'
                    ? 'bg-surface-container-lowest text-primary font-bold shadow-sm'
                    : 'text-on-surface-variant hover:text-primary font-medium'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-[18px] ${
                    paymentMethod === 'oneclick' ? 'text-secondary' : ''
                  }`}
                >
                  wallet
                </span>
                <span>Apple / Google</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('upi')}
                className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-[12px] transition-all cursor-pointer whitespace-nowrap ${
                  paymentMethod === 'upi'
                    ? 'bg-surface-container-lowest text-primary font-bold shadow-sm'
                    : 'text-on-surface-variant hover:text-primary font-medium'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-[18px] ${
                    paymentMethod === 'upi' ? 'text-secondary' : ''
                  }`}
                >
                  account_balance
                </span>
                <span>UPI / Transfer</span>
              </button>
            </div>

            {/* Card Form Panel */}
            {paymentMethod === 'card' && (
              <div className="space-y-4 pt-1">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="card-num"
                      className="text-[12px] font-semibold text-on-surface-variant"
                    >
                      Card Details
                    </label>
                    <div className="flex items-center gap-2 text-[10px] font-bold text-on-surface-variant">
                      <span>VISA</span>
                      <span aria-hidden="true">·</span>
                      <span>MC</span>
                      <span aria-hidden="true">·</span>
                      <span>AMEX</span>
                    </div>
                  </div>
                  <div className="relative">
                    <input
                      id="card-num"
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="4242 •••• •••• 4242"
                      className="w-full pl-11 pr-4 py-3 rounded-lg bg-surface-container-low text-on-surface text-[15px] tracking-wider tabular-nums focus:bg-surface-container-lowest focus:outline-2 focus:outline-secondary transition-all"
                    />
                    <span className="material-symbols-outlined absolute left-3.5 top-3.5 text-on-surface-variant text-[18px]">
                      credit_card
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="card-exp"
                      className="text-[12px] font-semibold text-on-surface-variant block"
                    >
                      Expiry MM / YY
                    </label>
                    <input
                      id="card-exp"
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      placeholder="MM/YY"
                      className="w-full px-4 py-3 rounded-lg bg-surface-container-low text-on-surface text-[15px] tabular-nums focus:bg-surface-container-lowest focus:outline-2 focus:outline-secondary transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="card-cvv"
                      className="text-[12px] font-semibold text-on-surface-variant block"
                    >
                      Security Code (CVC)
                    </label>
                    <div className="relative">
                      <input
                        id="card-cvv"
                        type="password"
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        placeholder="•••"
                        className="w-full px-4 py-3 rounded-lg bg-surface-container-low text-on-surface text-[15px] tabular-nums focus:bg-surface-container-lowest focus:outline-2 focus:outline-secondary transition-all"
                      />
                      <span className="material-symbols-outlined absolute right-3.5 top-3.5 text-on-surface-variant text-[18px]">
                        lock
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="card-holder"
                    className="text-[12px] font-semibold text-on-surface-variant block"
                  >
                    Cardholder Name
                  </label>
                  <input
                    id="card-holder"
                    type="text"
                    value={cardHolder}
                    onChange={(e) => setCardHolder(e.target.value)}
                    placeholder="Name as printed on card"
                    className="w-full px-4 py-3 rounded-lg bg-surface-container-low text-on-surface text-[15px] focus:bg-surface-container-lowest focus:outline-2 focus:outline-secondary transition-all"
                  />
                </div>
              </div>
            )}

            {/* Apple / Google Pay Panel */}
            {paymentMethod === 'oneclick' && (
              <div className="pt-1">
                <div className="p-6 rounded-xl bg-surface-container-low text-center space-y-3">
                  <span className="material-symbols-outlined text-[36px] text-primary">
                    contactless
                  </span>
                  <p className="font-display text-[20px] font-semibold text-primary">
                    Biometric One-Click Pay
                  </p>
                  <p className="text-[13px] text-on-surface-variant max-w-sm mx-auto">
                    Authorize instantly using Apple Pay FaceID or Google Wallet. Your dispatch slot will be confirmed immediately.
                  </p>
                  <button
                    type="button"
                    disabled={isProcessing}
                    onClick={() => handleCompletePayment('oneclick')}
                    className="w-full max-w-xs mx-auto py-3 px-6 rounded-full bg-primary text-on-primary flex items-center justify-center gap-2 text-[12px] font-bold shadow-md hover:opacity-90 transition-all cursor-pointer tabular-nums"
                  >
                    <span>Authorize ${totalAmount.toFixed(2)} with</span>
                    <span className="tracking-tight">Apple Pay / G Pay</span>
                  </button>
                </div>
              </div>
            )}

            {/* UPI / Transfer Panel */}
            {paymentMethod === 'upi' && (
              <div className="pt-1">
                <div className="p-5 rounded-xl bg-surface-container-low space-y-3">
                  <label
                    htmlFor="upi-id"
                    className="text-[12px] font-semibold text-on-surface-variant block"
                  >
                    Enter UPI ID / VPA Handle
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="upi-id"
                      type="text"
                      value={upiId}
                      onChange={(e) => {
                        setUpiId(e.target.value);
                        setUpiVerified(false);
                      }}
                      placeholder="yourname@okbank"
                      className="w-full px-4 py-3 rounded-lg bg-surface-container-lowest text-on-surface text-[15px] focus:outline-2 focus:outline-secondary"
                    />
                    <button
                      type="button"
                      onClick={handleVerifyUpi}
                      className="px-5 py-3 rounded-lg bg-secondary text-on-secondary text-[12px] font-bold shrink-0 cursor-pointer hover:bg-on-secondary-container transition-colors"
                    >
                      {upiVerified ? 'Verified' : 'Verify'}
                    </button>
                  </div>
                  <p className="text-[11px] text-on-surface-variant">
                    {upiVerified
                      ? `VPA handle ${upiId} verified for instant transfer.`
                      : 'Instant transfer available for all major bank UPI apps.'}
                  </p>
                </div>
              </div>
            )}

            {/* Kitchen & Trust Guarantees Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3">
              <div className="flex items-center gap-2.5 p-3 rounded-lg bg-surface-container-low">
                <span className="material-symbols-outlined text-secondary text-[20px]">
                  verified
                </span>
                <div>
                  <p className="text-[11px] text-primary font-bold">Tamper Seal</p>
                  <p className="text-[10px] text-on-surface-variant">
                    Intact cloche guarantee
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-lg bg-surface-container-low">
                <span
                  className="material-symbols-outlined text-on-tertiary-container text-[20px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  eco
                </span>
                <div>
                  <p className="text-[11px] text-primary font-bold">100% Eggless</p>
                  <p className="text-[10px] text-on-surface-variant">
                    Pure artisan certified
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-lg bg-surface-container-low">
                <span className="material-symbols-outlined text-secondary text-[20px]">
                  local_shipping
                </span>
                <div>
                  <p className="text-[11px] text-primary font-bold">Courier Temp Lock</p>
                  <p className="text-[10px] text-on-surface-variant">
                    Zero melted ganache
                  </p>
                </div>
              </div>
            </div>

            {/* Checkout CTA Button */}
            <div className="pt-2 space-y-3">
              <button
                type="button"
                disabled={isProcessing || boxItems.length === 0}
                onClick={() => handleCompletePayment()}
                className="w-full py-4 px-6 rounded-full bg-secondary disabled:bg-outline-variant text-on-secondary shadow-lg hover:bg-on-secondary-container transition-all flex items-center justify-center gap-3 group cursor-pointer disabled:cursor-not-allowed"
              >
                <span
                  className={`material-symbols-outlined text-[20px] ${
                    isProcessing ? 'animate-spin' : 'group-hover:scale-110 transition-transform'
                  }`}
                >
                  {isProcessing ? 'progress_activity' : 'lock'}
                </span>
                <span className="font-display text-[20px] font-semibold text-on-secondary tracking-wide tabular-nums">
                  {isProcessing
                    ? 'Confirming Cloche Reservation...'
                    : `Pay $${totalAmount.toFixed(2)} & Confirm Fresh Dispatch`}
                </span>
              </button>
              <p className="text-center text-[11px] text-on-surface-variant flex items-center justify-center gap-1.5">
                <span className="material-symbols-outlined text-[14px] text-secondary">
                  task_alt
                </span>
                <span>
                  Your small-batch allocation is held safely until order completion.
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: 'Your Craving Box' Order Summary */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-surface-container-lowest p-6 sm:p-7 rounded-xl shadow-sm space-y-6">
            <div className="flex items-center justify-between pb-2 gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary text-[20px]">
                    cookie
                  </span>
                  <h3 className="font-display text-[24px] font-semibold text-primary">
                    Your Craving Box
                  </h3>
                </div>
                <p className="text-[13px] text-on-surface-variant tabular-nums">
                  {boxItems.length} hand-poured {boxItems.length === 1 ? 'item' : 'items'} •{' '}
                  {totalTreats} authentic {totalTreats === 1 ? 'bake' : 'bakes'}
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[11px] font-bold whitespace-nowrap tabular-nums">
                {dispatchSlot === 'afternoon' ? 'Slot 1:00 PM' : 'Slot 5:00 PM'}
              </span>
            </div>

            {/* Box Contents List */}
            {boxItems.length === 0 ? (
              <div className="p-6 rounded-xl bg-surface-container-low text-center space-y-3">
                <p className="font-display text-[18px] font-semibold text-primary">
                  Your Craving Box is empty
                </p>
                <p className="text-[13px] text-on-surface-variant">
                  Return to our daily oven menu or load the Chef&apos;s 5-item curated box.
                </p>
                <div className="flex flex-wrap justify-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={onLoadSignatureBox}
                    className="px-4 py-2 rounded-full bg-secondary text-on-secondary text-[12px] font-bold cursor-pointer"
                  >
                    Load Chef&apos;s Signature Box
                  </button>
                  <button
                    type="button"
                    onClick={onBackToMenu}
                    className="px-4 py-2 rounded-full bg-surface-container-high text-primary text-[12px] font-bold cursor-pointer"
                  >
                    Browse Menu
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {boxItems.map((item) => (
                  <div
                    key={`${item.productId}-${item.variantId}`}
                    className="flex items-start gap-3.5 p-3 rounded-xl bg-surface-container-low transition-all"
                  >
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-lg object-cover shrink-0"
                      fallbackLabel={item.shortName}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-[16px] font-semibold text-primary truncate">
                          {item.shortName}
                        </h4>
                        <span className="text-[13px] text-primary font-bold shrink-0 tabular-nums">
                          ${(item.unitPrice * item.quantity).toFixed(2)}
                        </span>
                      </div>
                      <p className="text-[12px] text-on-surface-variant truncate italic">
                        {item.shortNote}
                      </p>
                      <div className="flex items-center justify-between pt-1.5 text-[11px]">
                        <div className="inline-flex items-center gap-1.5">
                          <span className="text-on-surface-variant tabular-nums">
                            Qty: {item.quantity} ({item.unitLabel})
                          </span>
                          <button
                            type="button"
                            aria-label={`Decrease ${item.shortName}`}
                            onClick={() =>
                              onUpdateQuantity(item.productId, item.variantId, -1)
                            }
                            className="w-5 h-5 rounded-full bg-surface-container-high hover:bg-secondary hover:text-on-secondary flex items-center justify-center cursor-pointer transition-colors"
                          >
                            -
                          </button>
                          <button
                            type="button"
                            aria-label={`Increase ${item.shortName}`}
                            onClick={() =>
                              onUpdateQuantity(item.productId, item.variantId, 1)
                            }
                            className="w-5 h-5 rounded-full bg-surface-container-high hover:bg-secondary hover:text-on-secondary flex items-center justify-center cursor-pointer transition-colors"
                          >
                            +
                          </button>
                        </div>
                        <span className="text-secondary font-semibold">
                          {item.eggless ? '100% Eggless' : item.badgeTag}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Promo Voucher Code Input */}
            <div className="pt-2">
              <label
                htmlFor="voucher-input"
                className="text-[12px] font-semibold text-on-surface-variant block mb-1.5"
              >
                Sweet Craving Voucher or Club Code
              </label>
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <input
                    id="voucher-input"
                    type="text"
                    value={voucherInput}
                    onChange={(e) => setVoucherInput(e.target.value)}
                    placeholder="SWEETDAWN"
                    className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-surface-container-low text-on-surface text-[13px] focus:bg-surface-container-lowest uppercase tracking-wider focus:outline-2 focus:outline-secondary"
                  />
                  <span className="material-symbols-outlined absolute left-2.5 top-2.5 text-secondary text-[18px]">
                    local_offer
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleVoucherSubmit}
                  className="px-4 py-2.5 rounded-lg bg-surface-container-highest text-primary text-[12px] font-bold hover:bg-surface-container transition-colors shrink-0 cursor-pointer"
                >
                  {activeVoucher &&
                  voucherInput.trim().toUpperCase() === activeVoucher.code
                    ? 'Applied'
                    : 'Apply'}
                </button>
              </div>
              {activeVoucher ? (
                <p className="text-[11px] font-semibold text-secondary pt-1.5 flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[13px]">
                      check_circle
                    </span>
                    <span>{activeVoucher.description}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onRemoveVoucher();
                      setVoucherInput('');
                      setVoucherFeedback(null);
                    }}
                    className="text-on-surface-variant hover:text-primary underline cursor-pointer"
                  >
                    Remove
                  </button>
                </p>
              ) : (
                <p className="text-[11px] text-on-surface-variant pt-1">
                  {voucherFeedback ?? 'Try DAWNBATCH or SWEETDAWN ($5 off) or NEEVE10 (10% off).'}
                </p>
              )}
            </div>

            {/* Pricing Breakdown Table */}
            <div className="p-4 rounded-xl bg-surface-container-low space-y-2.5">
              <div className="flex items-center justify-between text-[13px]">
                <span className="text-on-surface-variant">
                  Craving Box Subtotal ({boxItems.length} items / {totalTreats} treats)
                </span>
                <span className="text-on-surface font-medium tabular-nums">
                  ${subtotal.toFixed(2)}
                </span>
              </div>

              {discount > 0 && (
                <div className="flex items-center justify-between text-[13px]">
                  <span className="text-secondary font-medium">
                    {activeVoucher?.label ?? 'Small-Batch Discount'}
                  </span>
                  <span className="text-secondary font-bold tabular-nums">
                    -${discount.toFixed(2)}
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between text-[13px]">
                <div className="flex items-center gap-1">
                  <span className="text-on-surface-variant">
                    Signature Crystal Cloche &amp; Eco Thermal
                  </span>
                  <span
                    className="material-symbols-outlined text-[14px] text-on-surface-variant"
                    title="Protective travel pod"
                  >
                    info
                  </span>
                </div>
                <span className="text-on-tertiary-container font-bold tabular-nums">
                  FREE{' '}
                  <span className="text-on-surface-variant line-through font-normal text-[11px]">
                    ($3.00)
                  </span>
                </span>
              </div>

              <div className="flex items-center justify-between text-[13px]">
                <span className="text-on-surface-variant">
                  Same-Day Chilled Courier Delivery
                </span>
                <span className="text-on-surface font-medium tabular-nums">
                  ${deliveryFee.toFixed(2)}
                </span>
              </div>

              {/* Grand Total */}
              <div className="pt-3 border-t border-outline-variant/30 flex items-baseline justify-between">
                <div>
                  <span className="font-display text-[20px] text-primary font-bold">
                    Total Amount
                  </span>
                  <p className="text-[11px] text-on-surface-variant">
                    Taxes included • Receipt emailed
                  </p>
                </div>
                <div className="text-right">
                  <span className="font-display text-[32px] text-secondary font-bold leading-none tabular-nums">
                    ${totalAmount.toFixed(2)}
                  </span>
                  <span className="block text-[10px] font-bold text-on-surface-variant">
                    USD
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Fresh-From-Oven Cloche Guarantee Card */}
          <div className="bg-primary-container text-surface p-6 rounded-xl shadow-sm space-y-3 relative overflow-hidden">
            <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-secondary/15 rounded-full blur-xl pointer-events-none" />
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-secondary-fixed/20 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-secondary-fixed text-[22px]">
                  health_and_safety
                </span>
              </div>
              <h4 className="font-display text-[20px] font-semibold text-surface">
                Our Fresh-From-Oven Promise
              </h4>
            </div>
            <p className="text-[13px] leading-[20px] text-on-primary-container">
              If any of your crystal cloche pods arrive disturbed, smudged, or thermally softened during transit, we will dispatch an immediate replacement box directly from our evening 5:00 PM bake — no disputes, no return needed.
            </p>
            <div className="flex items-center gap-2 pt-1 text-[11px] text-secondary-fixed font-semibold">
              <span className="material-symbols-outlined text-[16px]">verified</span>
              <span>Chef Neeve&apos;s Personal Quality Guarantee</span>
            </div>
          </div>

          {/* Artisan Kitchen Transparency Widget */}
          <div className="bg-surface-container p-5 rounded-xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[12px] text-primary font-bold uppercase tracking-wider">
                Kitchen Batch Progress
              </span>
              <span className="text-[11px] text-secondary font-bold tabular-nums">
                88% Filled for {dispatchSlot === 'afternoon' ? '1:00 PM' : '5:00 PM'}
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-surface-container-high overflow-hidden">
              <div className="h-full bg-secondary rounded-full w-[88%]" />
            </div>
            <div className="flex items-center justify-between text-[11px] text-on-surface-variant tabular-nums">
              <span>Morning Bake: 42 / 48 boxes reserved</span>
              <span>Only 6 slots remain</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
