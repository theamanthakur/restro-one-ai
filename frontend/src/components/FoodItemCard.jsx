import React, { useState } from 'react';
import { Star, Plus, Minus, Info, Flame } from 'lucide-react';
import { useCart } from '../context/CartContext';
import FoodItemModal from './FoodItemModal';

export default function FoodItemCard({ item }) {
  const { items, addItem, updateQty, removeItem } = useCart();
  const [showModal, setShowModal] = useState(false);
  const cartItem = items.find(i => i.id === item.id);

  const handleAdd = () => addItem({
    id: item.id, name: item.name, price: item.price,
    originalPrice: item.originalPrice, image: item.image, isVeg: item.isVeg,
  });
  const handleIncrease = () => updateQty(item.id, (cartItem?.qty || 0) + 1);
  const handleDecrease = () => {
    if (cartItem?.qty === 1) removeItem(item.id);
    else updateQty(item.id, cartItem.qty - 1);
  };

  const discount = item.originalPrice ? Math.round((1 - item.price / item.originalPrice) * 100) : 0;

  return (
    <>
      <div
        className="bg-white rounded-2xl border border-stone-100 p-3 flex gap-3 hover:shadow-md transition-all hover:-translate-y-0.5 duration-200"
        data-testid={`food-item-${item.id}`}
      >
        {/* LEFT: Image */}
        <div className="relative flex-shrink-0 w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          {item.isBestseller && (
            <div className="absolute top-0 left-0 right-0 bg-amber-500/90 text-white text-[9px] font-bold px-1 py-0.5 flex items-center justify-center gap-0.5">
              <Flame className="w-2.5 h-2.5" /> BESTSELLER
            </div>
          )}
          {item.offer && (
            <div className="absolute bottom-0 left-0 right-0 bg-rose-600/90 text-white text-[9px] font-bold px-1 py-0.5 text-center">
              {item.offer}
            </div>
          )}
        </div>

        {/* RIGHT: Details */}
        <div className="flex-1 min-w-0 flex flex-col justify-between">
          <div>
            {/* Veg/Non-veg + Name */}
            <div className="flex items-start gap-1.5 mb-1">
              <div className={`mt-0.5 flex-shrink-0 w-3.5 h-3.5 border-2 rounded-sm flex items-center justify-center ${item.isVeg ? 'border-green-600' : 'border-red-600'}`}>
                <div className={`w-1.5 h-1.5 rounded-full ${item.isVeg ? 'bg-green-600' : 'bg-red-600'}`} />
              </div>
              <h3 className="text-sm font-semibold text-stone-800 leading-snug line-clamp-2">{item.name}</h3>
            </div>

            {/* Rating + serves */}
            <div className="flex items-center gap-1 mb-1">
              <Star className="w-3 h-3 text-green-600 fill-current" />
              <span className="text-xs text-stone-500 font-medium">{item.rating}</span>
              {item.serves && (
                <span className="text-xs text-stone-400 ml-0.5">· Serves {item.serves}</span>
              )}
            </div>

            <p className="text-xs text-stone-400 leading-relaxed line-clamp-2">{item.desc}</p>
          </div>

          {/* Bottom: Price + Controls */}
          <div className="flex items-end justify-between mt-2">
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-base font-bold text-stone-900">₹{item.price}</span>
                {item.originalPrice && item.originalPrice > item.price && (
                  <span className="text-xs text-stone-400 line-through">₹{item.originalPrice}</span>
                )}
              </div>
              {discount > 0 && (
                <span className="text-[10px] font-bold text-green-600">{discount}% saved</span>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              {/* Info icon */}
              <button
                onClick={() => setShowModal(true)}
                className="w-7 h-7 flex items-center justify-center rounded-lg bg-stone-50 border border-stone-100 hover:bg-stone-100 text-stone-400 hover:text-stone-600 transition-colors"
                data-testid={`item-info-${item.id}`}
                title="View details"
              >
                <Info className="w-3.5 h-3.5" />
              </button>

              {/* ADD / Qty controls */}
              {!cartItem ? (
                <button
                  onClick={handleAdd}
                  className="flex items-center gap-1 px-3 py-1.5 border-2 border-rose-500 text-rose-600 rounded-xl text-xs font-bold hover:bg-rose-600 hover:text-white transition-all shadow-sm"
                  data-testid={`add-to-cart-${item.id}`}
                >
                  <Plus className="w-3 h-3" /> ADD
                </button>
              ) : (
                <div className="flex items-center border-2 border-rose-500 rounded-xl overflow-hidden">
                  <button
                    onClick={handleDecrease}
                    className="w-7 h-7 flex items-center justify-center bg-rose-600 text-white hover:bg-rose-700 transition-colors"
                    data-testid={`decrease-qty-${item.id}`}
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="w-7 text-center text-xs font-bold text-rose-600" data-testid={`item-qty-${item.id}`}>
                    {cartItem.qty}
                  </span>
                  <button
                    onClick={handleIncrease}
                    className="w-7 h-7 flex items-center justify-center bg-rose-600 text-white hover:bg-rose-700 transition-colors"
                    data-testid={`increase-qty-${item.id}`}
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <FoodItemModal item={item} isOpen={showModal} onClose={() => setShowModal(false)} />
    </>
  );
}
