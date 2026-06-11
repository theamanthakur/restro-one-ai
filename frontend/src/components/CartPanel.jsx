import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, X, Minus, Plus, Tag, Truck, Info, ChevronUp, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { RESTAURANT_INFO } from '../data/menuData';

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

export default function CartPanel({ onBrowseMenu }) {
  const {
    items, coupon, itemCount, subtotal, couponDiscount, deliveryCharge, tax, total, totalSavings,
    updateQty, removeItem, applyCoupon, removeCoupon,
  } = useCart();

  const navigate = useNavigate();
  const [couponInput, setCouponInput] = useState('');
  const [couponMsg, setCouponMsg] = useState(null);
  const [showBreakdown, setShowBreakdown] = useState(true);

  const handleApplyCoupon = () => {
    if (!couponInput.trim()) return;
    const result = applyCoupon(couponInput.trim());
    if (result.success) {
      setCouponMsg({ type: 'success', text: `${result.coupon.desc}` });
    } else {
      setCouponMsg({ type: 'error', text: 'Invalid coupon code. Try GILDED10 or FIRST50' });
    }
    setTimeout(() => setCouponMsg(null), 4000);
  };

  const handleWhatsAppOrder = () => {
    let msg = `Hi! I'd like to place an order at Gilded Yard\n\n*My Order:*\n`;
    items.forEach(i => {
      msg += `• ${i.name} x${i.qty} — ₹${(i.price * i.qty).toLocaleString()}\n`;
    });
    if (coupon) msg += `\nCoupon: *${coupon}* (–₹${couponDiscount})\n`;
    msg += `Delivery: ₹${deliveryCharge}\nGST (5%): ₹${tax}\n*Grand Total: ₹${total.toLocaleString()}*\n\nPlease confirm my order!`;
    window.open(`https://wa.me/${RESTAURANT_INFO.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  if (itemCount === 0) {
    return (
      <div className="hidden lg:flex lg:col-span-3 flex-col" data-testid="cart-panel-empty">
        <div className="sticky top-4 bg-white rounded-2xl border border-stone-100 shadow-sm p-6 text-center">
          <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <ShoppingCart className="w-8 h-8 text-stone-400" />
          </div>
          <h3 className="font-bold text-stone-700 mb-1 font-display">Your cart is empty</h3>
          <p className="text-xs text-stone-400 mb-4">Add items from the menu to get started</p>
          <button
            onClick={onBrowseMenu}
            className="w-full py-2.5 bg-rose-600 text-white rounded-xl font-semibold text-sm hover:bg-rose-700 transition-colors"
            data-testid="browse-menu-btn"
          >
            Browse Menu
          </button>
          {/* Quick coupon hint */}
          <div className="mt-4 p-3 bg-amber-50 rounded-xl text-left">
            <p className="text-xs font-bold text-amber-700 mb-1">Available Offers</p>
            <p className="text-xs text-amber-600">GILDED10 — 10% off your order</p>
            <p className="text-xs text-amber-600">FIRST50 — 50% off (max ₹200)</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="hidden lg:flex lg:col-span-3 flex-col" data-testid="cart-panel">
      <div className="sticky top-4 bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden max-h-[calc(100vh-40px)] flex flex-col">
        {/* Header */}
        <div className="px-4 py-3 border-b border-stone-100 flex items-center justify-between bg-stone-50">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-4 h-4 text-rose-500" />
            <span className="font-bold text-stone-800 text-sm font-display">Your Order</span>
          </div>
          <span className="text-xs font-semibold bg-rose-100 text-rose-600 px-2 py-0.5 rounded-full" data-testid="cart-item-count">
            {itemCount} item{itemCount !== 1 ? 's' : ''}
          </span>
        </div>

        {/* Items - scrollable */}
        <div className="flex-1 overflow-y-auto py-2">
          {items.map(item => (
            <div key={item.id} className="flex items-center gap-3 px-4 py-2.5 hover:bg-stone-50" data-testid={`cart-item-${item.id}`}>
              <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-stone-800 leading-snug truncate">{item.name}</p>
                <p className="text-xs text-stone-500">₹{item.price} each</p>
              </div>
              {/* Qty Controls */}
              <div className="flex items-center gap-1 border border-rose-200 rounded-lg overflow-hidden">
                <button
                  onClick={() => { if (item.qty === 1) removeItem(item.id); else updateQty(item.id, item.qty - 1); }}
                  className="w-6 h-7 bg-rose-50 text-rose-600 flex items-center justify-center hover:bg-rose-100 transition-colors"
                  data-testid={`cart-decrease-${item.id}`}
                >
                  <Minus className="w-2.5 h-2.5" />
                </button>
                <span className="w-6 text-center text-xs font-bold text-stone-700" data-testid={`cart-qty-${item.id}`}>{item.qty}</span>
                <button
                  onClick={() => updateQty(item.id, item.qty + 1)}
                  className="w-6 h-7 bg-rose-50 text-rose-600 flex items-center justify-center hover:bg-rose-100 transition-colors"
                  data-testid={`cart-increase-${item.id}`}
                >
                  <Plus className="w-2.5 h-2.5" />
                </button>
              </div>
              <span className="text-sm font-bold text-stone-900 w-14 text-right" data-testid={`cart-item-total-${item.id}`}>
                ₹{(item.price * item.qty).toLocaleString()}
              </span>
            </div>
          ))}
        </div>

        {/* Coupon */}
        <div className="px-4 py-3 border-t border-stone-100 bg-stone-50">
          {coupon ? (
            <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-xl px-3 py-2">
              <div className="flex items-center gap-2">
                <Tag className="w-3.5 h-3.5 text-green-600" />
                <span className="text-xs font-bold text-green-700">{coupon} applied — saved ₹{couponDiscount}</span>
              </div>
              <button onClick={removeCoupon} className="text-green-600 hover:text-green-800 transition-colors" data-testid="remove-coupon-btn">
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter coupon code"
                  value={couponInput}
                  onChange={e => setCouponInput(e.target.value.toUpperCase())}
                  onKeyDown={e => e.key === 'Enter' && handleApplyCoupon()}
                  className="flex-1 px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs focus:outline-none focus:border-rose-400 transition-all"
                  data-testid="coupon-input"
                />
                <button
                  onClick={handleApplyCoupon}
                  className="px-4 py-2 bg-rose-600 text-white rounded-xl text-xs font-bold hover:bg-rose-700 transition-colors"
                  data-testid="apply-coupon-btn"
                >
                  Apply
                </button>
              </div>
              {couponMsg && (
                <p className={`mt-1.5 text-xs px-1 ${couponMsg.type === 'success' ? 'text-green-600' : 'text-red-500'}`} data-testid="coupon-message">
                  {couponMsg.text}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Price Breakdown */}
        <div className="px-4 py-3 border-t border-stone-100">
          <button
            onClick={() => setShowBreakdown(p => !p)}
            className="flex items-center justify-between w-full text-xs font-semibold text-stone-600 mb-2"
            data-testid="toggle-breakdown-btn"
          >
            <span>Price Breakdown</span>
            {showBreakdown ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>

          {showBreakdown && (
            <div className="space-y-1.5 text-xs text-stone-600">
              <div className="flex justify-between">
                <span>Subtotal ({itemCount} items)</span>
                <span>₹{subtotal.toLocaleString()}</span>
              </div>
              {couponDiscount > 0 && (
                <div className="flex justify-between text-green-600 font-medium">
                  <span>Coupon Discount</span>
                  <span>–₹{couponDiscount}</span>
                </div>
              )}
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-1">
                  <Truck className="w-3 h-3" /> Delivery
                </span>
                <span className={deliveryCharge === 0 ? 'text-green-600 font-medium' : ''}>
                  {deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="flex items-center gap-1">
                  GST (5%) <Info className="w-2.5 h-2.5 text-stone-400" />
                </span>
                <span>₹{tax}</span>
              </div>
            </div>
          )}

          {/* Savings Banner */}
          {totalSavings > 0 && (
            <div className="mt-3 bg-green-50 border border-green-100 rounded-xl px-3 py-2 flex items-center justify-between">
              <span className="text-xs font-semibold text-green-700">Total Savings</span>
              <span className="text-sm font-extrabold text-green-600" data-testid="total-savings">₹{totalSavings.toLocaleString()}</span>
            </div>
          )}

          <div className="flex justify-between items-center pt-3 mt-2 border-t border-stone-200">
            <span className="font-bold text-stone-900 text-sm">Grand Total</span>
            <span className="font-extrabold text-lg text-stone-900" data-testid="cart-grand-total">₹{total.toLocaleString()}</span>
          </div>
        </div>

        {/* CTAs */}
        <div className="px-4 pb-4 space-y-2">
          <button
            onClick={handleWhatsAppOrder}
            className="w-full flex items-center justify-center gap-2 py-3 bg-green-500 text-white rounded-xl font-bold text-sm hover:bg-green-600 transition-all shadow-sm"
            data-testid="whatsapp-order-cart-btn"
          >
            <WhatsAppIcon />
            Order via WhatsApp
          </button>
          <button
            onClick={() => navigate('/checkout')}
            className="w-full py-3 bg-rose-600 text-white rounded-xl font-bold text-sm hover:bg-rose-700 transition-all shadow-sm"
            data-testid="proceed-to-checkout"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
