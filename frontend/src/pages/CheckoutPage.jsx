import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Clock, ChevronDown, ChevronUp, Tag, Truck, Info, Check, CreditCard, Smartphone, Banknote, Building2, Zap } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { RESTAURANT_INFO, COUPONS } from '../data/menuData';

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const PAYMENT_METHODS = [
  { id: 'upi', label: 'UPI', icon: Smartphone, desc: 'GPay, PhonePe, Paytm, BHIM', recommended: true },
  { id: 'card', label: 'Credit / Debit Card', icon: CreditCard, desc: 'Visa, Mastercard, Rupay' },
  { id: 'netbanking', label: 'Net Banking', icon: Building2, desc: 'All major banks supported' },
  { id: 'cod', label: 'Cash on Delivery', icon: Banknote, desc: 'Pay when order arrives' },
];

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, coupon, itemCount, subtotal, couponDiscount, deliveryCharge, tax, total, totalSavings, updateQty, removeItem, applyCoupon, removeCoupon } = useCart();

  const [address, setAddress] = useState({ name: '', phone: '', line1: '', line2: '', landmark: '', pincode: '', type: 'Home' });
  const [deliverySlot, setDeliverySlot] = useState('asap');
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [couponInput, setCouponInput] = useState('');
  const [couponMsg, setCouponMsg] = useState(null);
  const [orderExpanded, setOrderExpanded] = useState(false);
  const [placed, setPlaced] = useState(false);

  if (itemCount === 0 && !placed) {
    return (
      <div className="min-h-screen bg-stone-50 flex flex-col items-center justify-center gap-4">
        <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center">
          <svg className="w-10 h-10 text-stone-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
        </div>
        <p className="text-stone-700 font-semibold">Your cart is empty</p>
        <button onClick={() => navigate('/')} className="px-6 py-3 bg-rose-600 text-white rounded-xl font-bold hover:bg-rose-700 transition-colors">
          Browse Menu
        </button>
      </div>
    );
  }

  const handleApplyCoupon = () => {
    if (!couponInput.trim()) return;
    const result = applyCoupon(couponInput.trim());
    if (result.success) {
      setCouponMsg({ type: 'success', text: result.coupon.desc });
    } else {
      setCouponMsg({ type: 'error', text: 'Invalid code. Try GILDED10 or FIRST50' });
    }
    setTimeout(() => setCouponMsg(null), 3000);
  };

  const handlePlaceOrder = () => {
    const method = PAYMENT_METHODS.find(m => m.id === paymentMethod);
    let msg = `*New Order — Gilded Yard*\n\n`;
    if (address.name) {
      msg += `*Delivery Details:*\nName: ${address.name}\nPhone: ${address.phone}\nAddress: ${[address.line1, address.line2, address.landmark].filter(Boolean).join(', ')}, Gurugram – ${address.pincode}\n\n`;
    }
    msg += `*Order Items:*\n`;
    items.forEach(i => { msg += `• ${i.name} x${i.qty} — ₹${i.price * i.qty}\n`; });
    if (coupon) msg += `\n*Coupon:* ${coupon} (–₹${couponDiscount})`;
    msg += `\n*Delivery:* ${deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}`;
    msg += `\n*GST (5%):* ₹${tax}`;
    msg += `\n*Grand Total: ₹${total}*`;
    msg += `\n*Payment:* ${method?.label || paymentMethod}`;
    msg += `\n*Delivery:* ${deliverySlot === 'asap' ? 'ASAP (30-45 mins)' : 'Scheduled'}`;
    msg += `\n\nPlease confirm my order! 🙏`;
    setPlaced(true);
    window.open(`https://wa.me/${RESTAURANT_INFO.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-stone-50" data-testid="checkout-page">
      {/* Sticky Header */}
      <div className="sticky top-0 z-50 bg-white border-b border-stone-100 shadow-sm">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center gap-3">
          <button onClick={() => navigate('/')} className="p-2 hover:bg-stone-100 rounded-xl transition-colors" data-testid="checkout-back-btn">
            <ArrowLeft className="w-5 h-5 text-stone-700" />
          </button>
          <div className="flex-1">
            <h1 className="text-lg font-bold text-stone-900 font-display">Checkout</h1>
            <p className="text-xs text-stone-500">{itemCount} item{itemCount !== 1 ? 's' : ''} · Gilded Yard</p>
          </div>
          {totalSavings > 0 && (
            <span className="bg-green-50 text-green-700 text-xs font-bold px-2.5 py-1 rounded-full border border-green-200" data-testid="checkout-savings">
              Saving ₹{totalSavings}
            </span>
          )}
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-5 space-y-4 pb-32">

        {/* Order Summary */}
        <div className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden" data-testid="order-summary-section">
          <button
            onClick={() => setOrderExpanded(p => !p)}
            className="w-full flex items-center justify-between px-5 py-4"
            data-testid="toggle-order-summary"
          >
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-rose-50 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
              </div>
              <span className="font-bold text-stone-800">Order Summary</span>
              <span className="text-xs bg-stone-100 text-stone-500 px-2 py-0.5 rounded-full">{itemCount} items</span>
            </div>
            {orderExpanded ? <ChevronUp className="w-4 h-4 text-stone-400" /> : <ChevronDown className="w-4 h-4 text-stone-400" />}
          </button>

          {orderExpanded && (
            <div className="border-t border-stone-100 px-5 pb-4 space-y-3">
              {items.map(item => (
                <div key={item.id} className="flex items-center gap-3" data-testid={`checkout-item-${item.id}`}>
                  <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-stone-800 truncate">{item.name}</p>
                    <p className="text-xs text-stone-400">₹{item.price} each</p>
                  </div>
                  <div className="flex items-center gap-1 border border-rose-200 rounded-lg overflow-hidden">
                    <button onClick={() => { if (item.qty === 1) removeItem(item.id); else updateQty(item.id, item.qty - 1); }} className="w-7 h-7 bg-rose-50 text-rose-600 flex items-center justify-center text-sm font-bold">–</button>
                    <span className="w-6 text-center text-sm font-bold text-stone-700">{item.qty}</span>
                    <button onClick={() => updateQty(item.id, item.qty + 1)} className="w-7 h-7 bg-rose-50 text-rose-600 flex items-center justify-center text-sm font-bold">+</button>
                  </div>
                  <span className="text-sm font-bold text-stone-900 w-14 text-right">₹{item.price * item.qty}</span>
                </div>
              ))}
            </div>
          )}
          {!orderExpanded && (
            <div className="border-t border-stone-50 px-5 py-2">
              <div className="flex -space-x-2 overflow-hidden">
                {items.slice(0, 4).map(item => (
                  <img key={item.id} src={item.image} alt={item.name} className="w-8 h-8 rounded-full border-2 border-white object-cover" />
                ))}
                {items.length > 4 && <div className="w-8 h-8 rounded-full border-2 border-white bg-stone-200 flex items-center justify-center text-[10px] font-bold text-stone-600">+{items.length - 4}</div>}
              </div>
            </div>
          )}
        </div>

        {/* Delivery Address */}
        <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5" data-testid="delivery-address-section">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-rose-50 rounded-lg flex items-center justify-center">
              <MapPin className="w-4 h-4 text-rose-500" />
            </div>
            <h2 className="font-bold text-stone-800">Delivery Address</h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <input type="text" placeholder="Full Name *" value={address.name} onChange={e => setAddress(p => ({ ...p, name: e.target.value }))} className="col-span-1 px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-50 transition-all" data-testid="address-name-input" />
            <input type="tel" placeholder="Phone *" value={address.phone} onChange={e => setAddress(p => ({ ...p, phone: e.target.value }))} className="col-span-1 px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-50 transition-all" data-testid="address-phone-input" />
            <input type="text" placeholder="House No., Flat, Building *" value={address.line1} onChange={e => setAddress(p => ({ ...p, line1: e.target.value }))} className="col-span-2 px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-50 transition-all" data-testid="address-line1-input" />
            <input type="text" placeholder="Street, Area" value={address.line2} onChange={e => setAddress(p => ({ ...p, line2: e.target.value }))} className="col-span-2 px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-50 transition-all" />
            <input type="text" placeholder="Landmark (optional)" value={address.landmark} onChange={e => setAddress(p => ({ ...p, landmark: e.target.value }))} className="col-span-1 px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-50 transition-all" />
            <input type="text" placeholder="Pincode" value={address.pincode} onChange={e => setAddress(p => ({ ...p, pincode: e.target.value }))} className="col-span-1 px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-50 transition-all" data-testid="address-pincode-input" />
          </div>
          <div className="flex gap-2 mt-3">
            {['Home', 'Work', 'Other'].map(t => (
              <button key={t} onClick={() => setAddress(p => ({ ...p, type: t }))} className={`px-4 py-1.5 rounded-xl text-xs font-semibold border transition-all ${address.type === t ? 'bg-rose-600 text-white border-rose-600' : 'bg-white text-stone-600 border-stone-200 hover:border-stone-400'}`} data-testid={`address-type-${t.toLowerCase()}`}>
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Delivery Time */}
        <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5" data-testid="delivery-time-section">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-rose-50 rounded-lg flex items-center justify-center">
              <Clock className="w-4 h-4 text-rose-500" />
            </div>
            <h2 className="font-bold text-stone-800">Delivery Time</h2>
          </div>
          <div className="space-y-2">
            <label className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${deliverySlot === 'asap' ? 'border-rose-500 bg-rose-50' : 'border-stone-100'}`} data-testid="delivery-asap">
              <input type="radio" name="slot" value="asap" checked={deliverySlot === 'asap'} onChange={() => setDeliverySlot('asap')} className="sr-only" />
              <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${deliverySlot === 'asap' ? 'border-rose-500' : 'border-stone-300'}`}>
                {deliverySlot === 'asap' && <div className="w-2 h-2 bg-rose-500 rounded-full" />}
              </div>
              <div>
                <p className="font-semibold text-stone-800 text-sm">ASAP — 30-45 mins</p>
                <p className="text-xs text-stone-500">Fastest delivery available</p>
              </div>
              <Zap className="w-4 h-4 text-amber-500 ml-auto" />
            </label>
            <label className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${deliverySlot === 'schedule' ? 'border-rose-500 bg-rose-50' : 'border-stone-100'}`} data-testid="delivery-schedule">
              <input type="radio" name="slot" value="schedule" checked={deliverySlot === 'schedule'} onChange={() => setDeliverySlot('schedule')} className="sr-only" />
              <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${deliverySlot === 'schedule' ? 'border-rose-500' : 'border-stone-300'}`}>
                {deliverySlot === 'schedule' && <div className="w-2 h-2 bg-rose-500 rounded-full" />}
              </div>
              <div>
                <p className="font-semibold text-stone-800 text-sm">Schedule for Later</p>
                <p className="text-xs text-stone-500">Choose a time slot</p>
              </div>
            </label>
          </div>
        </div>

        {/* Apply Offer */}
        <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5" data-testid="checkout-offers-section">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-amber-50 rounded-lg flex items-center justify-center">
              <Tag className="w-4 h-4 text-amber-500" />
            </div>
            <h2 className="font-bold text-stone-800">Apply Offer</h2>
          </div>
          {coupon ? (
            <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-xl px-4 py-3">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-600" />
                <div>
                  <p className="text-sm font-bold text-green-700">{coupon} applied</p>
                  <p className="text-xs text-green-600">You save ₹{couponDiscount} on this order!</p>
                </div>
              </div>
              <button onClick={removeCoupon} className="text-xs text-stone-500 font-semibold underline hover:text-stone-700" data-testid="checkout-remove-coupon">Remove</button>
            </div>
          ) : (
            <>
              <div className="flex gap-2">
                <input type="text" placeholder="Enter coupon code" value={couponInput} onChange={e => setCouponInput(e.target.value.toUpperCase())} onKeyDown={e => e.key === 'Enter' && handleApplyCoupon()} className="flex-1 px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-50 transition-all" data-testid="checkout-coupon-input" />
                <button onClick={handleApplyCoupon} className="px-5 py-2.5 bg-rose-600 text-white rounded-xl text-sm font-bold hover:bg-rose-700 transition-colors" data-testid="checkout-apply-coupon-btn">Apply</button>
              </div>
              {couponMsg && <p className={`mt-1.5 text-xs px-1 ${couponMsg.type === 'success' ? 'text-green-600' : 'text-red-500'}`}>{couponMsg.text}</p>}
              <div className="flex flex-wrap gap-2 mt-3">
                {Object.entries(COUPONS).map(([code, c]) => (
                  <button key={code} onClick={() => { setCouponInput(code); }} className="text-xs bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-1 rounded-full font-semibold hover:bg-amber-100 transition-colors" data-testid={`coupon-chip-${code.toLowerCase()}`}>
                    {code}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Savings highlight */}
        {totalSavings > 0 && (
          <div className="bg-green-500 text-white rounded-2xl p-4 flex items-center gap-3" data-testid="savings-highlight">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <p className="font-extrabold text-lg">You're saving ₹{totalSavings}!</p>
              <p className="text-sm text-green-100">Great choice — max savings applied</p>
            </div>
          </div>
        )}

        {/* Payment Method */}
        <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5" data-testid="payment-section">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-rose-50 rounded-lg flex items-center justify-center">
              <CreditCard className="w-4 h-4 text-rose-500" />
            </div>
            <h2 className="font-bold text-stone-800">Payment Method</h2>
          </div>
          <div className="space-y-2">
            {PAYMENT_METHODS.map(method => (
              <label key={method.id} className={`flex items-center gap-3 p-3.5 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === method.id ? 'border-rose-500 bg-rose-50' : 'border-stone-100 hover:border-stone-200'}`} data-testid={`payment-${method.id}`}>
                <input type="radio" name="payment" value={method.id} checked={paymentMethod === method.id} onChange={() => setPaymentMethod(method.id)} className="sr-only" />
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${paymentMethod === method.id ? 'border-rose-500' : 'border-stone-300'}`}>
                  {paymentMethod === method.id && <div className="w-2 h-2 bg-rose-500 rounded-full" />}
                </div>
                <div className="w-9 h-9 bg-stone-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <method.icon className="w-4 h-4 text-stone-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-stone-800">{method.label}</p>
                    {method.recommended && <span className="text-[10px] font-bold bg-green-100 text-green-700 px-2 py-0.5 rounded-full">RECOMMENDED</span>}
                  </div>
                  <p className="text-xs text-stone-500">{method.desc}</p>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Price Breakdown */}
        <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5" data-testid="price-breakdown-section">
          <h2 className="font-bold text-stone-800 mb-4">Price Breakdown</h2>
          <div className="space-y-2.5 text-sm">
            <div className="flex justify-between text-stone-600">
              <span>Subtotal ({itemCount} items)</span><span>₹{subtotal.toLocaleString()}</span>
            </div>
            {couponDiscount > 0 && (
              <div className="flex justify-between text-green-600 font-semibold">
                <span className="flex items-center gap-1"><Tag className="w-3.5 h-3.5" />Coupon ({coupon})</span>
                <span>–₹{couponDiscount}</span>
              </div>
            )}
            <div className="flex justify-between text-stone-600">
              <span className="flex items-center gap-1"><Truck className="w-3.5 h-3.5" />Delivery Charge</span>
              <span className={deliveryCharge === 0 ? 'text-green-600 font-semibold' : ''}>{deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}</span>
            </div>
            {deliveryCharge > 0 && (
              <p className="text-xs text-amber-600 bg-amber-50 px-3 py-1.5 rounded-lg">Add ₹{499 - subtotal} more for free delivery!</p>
            )}
            <div className="flex justify-between text-stone-600">
              <span className="flex items-center gap-1"><Info className="w-3.5 h-3.5" />GST & Charges (5%)</span>
              <span>₹{tax}</span>
            </div>
          </div>
          <div className="border-t-2 border-stone-100 mt-3 pt-3 flex justify-between items-center">
            <span className="font-extrabold text-stone-900 text-base">Grand Total</span>
            <span className="font-extrabold text-xl text-stone-900" data-testid="checkout-grand-total">₹{total.toLocaleString()}</span>
          </div>
          {totalSavings > 0 && (
            <div className="mt-2 text-center text-xs text-green-600 font-bold bg-green-50 py-1.5 rounded-lg">
              Total savings on this order: ₹{totalSavings}
            </div>
          )}
        </div>
      </div>

      {/* Sticky Place Order Footer */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t-2 border-stone-100 shadow-2xl px-4 py-4" data-testid="place-order-footer">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={handlePlaceOrder}
            className="w-full flex items-center justify-center gap-3 py-4 bg-green-500 text-white rounded-2xl font-extrabold text-base hover:bg-green-600 active:scale-95 transition-all shadow-lg"
            data-testid="place-order-btn"
          >
            <WhatsAppIcon />
            <span>Place Order via WhatsApp</span>
            <span className="bg-white/20 px-3 py-1 rounded-xl text-sm font-bold">₹{total.toLocaleString()}</span>
          </button>
          <p className="text-center text-xs text-stone-400 mt-2">Your order will be confirmed via WhatsApp</p>
        </div>
      </div>
    </div>
  );
}
