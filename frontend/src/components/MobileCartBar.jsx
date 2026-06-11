import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, ChevronUp, X, Minus, Plus, Tag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { RESTAURANT_INFO } from '../data/menuData';

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

export default function MobileCartBar() {
  const {
    items, coupon, itemCount, subtotal, couponDiscount, deliveryCharge, tax, total, totalSavings,
    updateQty, removeItem, applyCoupon, removeCoupon,
  } = useCart();

  const navigate = useNavigate();
  const [expanded, setExpanded] = useState(false);
  const [couponInput, setCouponInput] = useState('');
  const [couponMsg, setCouponMsg] = useState(null);

  if (itemCount === 0) return null;

  const handleWhatsApp = () => {
    let msg = `Hi! I'd like to order from Gilded Yard:\n\n`;
    items.forEach(i => { msg += `• ${i.name} x${i.qty} — ₹${i.price * i.qty}\n`; });
    if (coupon) msg += `\nCoupon: ${coupon} (–₹${couponDiscount})\n`;
    msg += `\n*Total: ₹${total}*\nPlease confirm!`;
    window.open(`https://wa.me/${RESTAURANT_INFO.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const handleApply = () => {
    if (!couponInput.trim()) return;
    const result = applyCoupon(couponInput.trim());
    if (result.success) {
      setCouponMsg({ type: 'success', text: `${result.coupon.desc}` });
    } else {
      setCouponMsg({ type: 'error', text: 'Invalid code. Try GILDED10' });
    }
    setTimeout(() => setCouponMsg(null), 3000);
  };

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50" data-testid="mobile-cart-bar">
      {/* Expanded Mini Cart */}
      {expanded && (
        <div className="bg-white border-t border-stone-200 shadow-2xl max-h-80 overflow-y-auto">
          {/* Items */}
          <div className="px-4 py-3 space-y-2">
            {items.map(item => (
              <div key={item.id} className="flex items-center gap-3" data-testid={`mobile-cart-item-${item.id}`}>
                <img src={item.image} alt={item.name} className="w-8 h-8 rounded-lg object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-stone-800 truncate">{item.name}</p>
                  <p className="text-xs text-stone-500">₹{item.price}</p>
                </div>
                <div className="flex items-center gap-0.5 border border-rose-200 rounded-lg overflow-hidden">
                  <button
                    onClick={() => { if (item.qty === 1) removeItem(item.id); else updateQty(item.id, item.qty - 1); }}
                    className="w-6 h-6 bg-rose-50 text-rose-600 flex items-center justify-center"
                    data-testid={`mobile-decrease-${item.id}`}
                  >
                    <Minus className="w-2.5 h-2.5" />
                  </button>
                  <span className="w-5 text-center text-xs font-bold">{item.qty}</span>
                  <button
                    onClick={() => updateQty(item.id, item.qty + 1)}
                    className="w-6 h-6 bg-rose-50 text-rose-600 flex items-center justify-center"
                    data-testid={`mobile-increase-${item.id}`}
                  >
                    <Plus className="w-2.5 h-2.5" />
                  </button>
                </div>
                <span className="text-xs font-bold text-stone-800 w-12 text-right">₹{item.price * item.qty}</span>
              </div>
            ))}
          </div>

          {/* Coupon */}
          <div className="px-4 pb-3">
            {coupon ? (
              <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-xl px-3 py-2">
                <div className="flex items-center gap-2">
                  <Tag className="w-3 h-3 text-green-600" />
                  <span className="text-xs font-bold text-green-700">{coupon} — saved ₹{couponDiscount}</span>
                </div>
                <button onClick={removeCoupon} className="text-green-600" data-testid="mobile-remove-coupon">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Coupon code"
                  value={couponInput}
                  onChange={e => setCouponInput(e.target.value.toUpperCase())}
                  className="flex-1 px-3 py-2 bg-stone-100 border border-stone-200 rounded-xl text-xs focus:outline-none focus:border-rose-400 transition-all"
                  data-testid="mobile-coupon-input"
                />
                <button onClick={handleApply} className="px-3 py-2 bg-rose-600 text-white rounded-xl text-xs font-bold" data-testid="mobile-apply-coupon">
                  Apply
                </button>
              </div>
            )}
            {couponMsg && (
              <p className={`mt-1 text-xs ${couponMsg.type === 'success' ? 'text-green-600' : 'text-red-500'}`}>{couponMsg.text}</p>
            )}
          </div>

          {/* Price Summary */}
          <div className="px-4 pb-3 pt-2 border-t border-stone-100 text-xs text-stone-600 space-y-1">
            <div className="flex justify-between"><span>Subtotal</span><span>₹{subtotal}</span></div>
            {couponDiscount > 0 && <div className="flex justify-between text-green-600"><span>Discount</span><span>–₹{couponDiscount}</span></div>}
            <div className="flex justify-between"><span>Delivery</span><span className={deliveryCharge === 0 ? 'text-green-600' : ''}>{deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}</span></div>
            <div className="flex justify-between"><span>GST (5%)</span><span>₹{tax}</span></div>
          </div>
        </div>
      )}

      {/* Main Bottom Bar */}
      <div className="bg-rose-600 px-4 py-3 flex items-center gap-3 shadow-2xl">
        <button onClick={() => setExpanded(p => !p)} className="flex items-center gap-2 flex-1" data-testid="mobile-cart-toggle">
          <div className="relative">
            <ShoppingCart className="w-5 h-5 text-white" />
            <span className="absolute -top-2 -right-2 w-4 h-4 bg-amber-400 text-stone-900 text-[10px] font-extrabold rounded-full flex items-center justify-center" data-testid="mobile-cart-badge">
              {itemCount}
            </span>
          </div>
          <div className="text-white text-left">
            <p className="text-xs font-semibold opacity-80">{itemCount} item{itemCount !== 1 ? 's' : ''}</p>
            <p className="text-base font-extrabold" data-testid="mobile-cart-total">₹{total.toLocaleString()}</p>
          </div>
          {totalSavings > 0 && (
            <span className="text-xs bg-white/20 text-white px-2 py-0.5 rounded-full font-semibold">Saved ₹{totalSavings}</span>
          )}
          <ChevronUp className={`w-4 h-4 text-white ml-auto transition-transform ${expanded ? 'rotate-180' : ''}`} />
        </button>

        <div className="flex gap-2">
          <button onClick={handleWhatsApp} className="flex items-center gap-1.5 bg-green-500 text-white px-3 py-2 rounded-xl text-xs font-bold hover:bg-green-600 transition-colors whitespace-nowrap" data-testid="mobile-whatsapp-order-btn">
            <WhatsAppIcon /> Order
          </button>
          <button
            onClick={() => navigate('/checkout')}
            className="bg-white text-rose-600 px-4 py-2 rounded-xl text-xs font-extrabold hover:bg-rose-50 transition-colors whitespace-nowrap"
            data-testid="mobile-checkout-btn"
          >
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
