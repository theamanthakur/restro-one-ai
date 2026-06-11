import React from 'react';
import { Star, Plus, Minus } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function FoodItemCard({ item }) {
  const { items, addItem, updateQty, removeItem } = useCart();
  const cartItem = items.find(i => i.id === item.id);

  const handleAdd = () => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      originalPrice: item.originalPrice,
      image: item.image,
      isVeg: item.isVeg,
    });
  };

  const handleIncrease = () => updateQty(item.id, (cartItem?.qty || 0) + 1);
  const handleDecrease = () => {
    if (cartItem?.qty === 1) removeItem(item.id);
    else updateQty(item.id, cartItem.qty - 1);
  };

  const discount = item.originalPrice ? Math.round((1 - item.price / item.originalPrice) * 100) : 0;

  return (
    <div
      className="bg-white rounded-2xl border border-stone-100 p-4 flex gap-4 hover:shadow-md transition-all hover:-translate-y-0.5 duration-200 relative overflow-hidden"
      data-testid={`food-item-${item.id}`}
    >
      {/* Bestseller ribbon */}
      {item.isBestseller && (
        <div className="absolute top-0 left-0 bg-amber-500 text-white text-[10px] font-bold px-3 py-0.5 rounded-br-lg">
          BESTSELLER
        </div>
      )}

      {/* Details */}
      <div className="flex-1 min-w-0 pt-1">
        {/* Veg/Non-veg indicator */}
        <div className={`inline-flex w-4 h-4 border-2 rounded-sm items-center justify-center mb-2 ${item.isVeg ? 'border-green-600' : 'border-red-600'}`}>
          <div className={`w-2 h-2 rounded-full ${item.isVeg ? 'bg-green-600' : 'bg-red-600'}`} />
        </div>

        <h3 className="text-sm font-semibold text-stone-800 leading-snug mb-1 pr-2">{item.name}</h3>
        
        {/* Rating */}
        <div className="flex items-center gap-1 mb-1">
          <Star className="w-3 h-3 text-green-600 fill-current" />
          <span className="text-xs text-stone-500 font-medium">{item.rating}</span>
          {item.serves && (
            <span className="text-xs text-stone-400 ml-1">• Serves {item.serves}</span>
          )}
        </div>

        <p className="text-xs text-stone-500 leading-relaxed line-clamp-2 mb-3">{item.desc}</p>

        {/* Price Row */}
        <div className="flex items-center gap-2">
          <span className="text-base font-bold text-stone-900">₹{item.price}</span>
          {item.originalPrice && item.originalPrice > item.price && (
            <span className="text-xs text-stone-400 line-through">₹{item.originalPrice}</span>
          )}
          {discount > 0 && (
            <span className="text-xs font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded-md">
              {discount}% OFF
            </span>
          )}
        </div>
      </div>

      {/* Image + Add Button */}
      <div className="flex-shrink-0 flex flex-col items-center gap-2">
        <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          {item.offer && (
            <div className="absolute top-1 left-1 bg-rose-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-md">
              {item.offer}
            </div>
          )}
        </div>

        {/* Add / Qty Control */}
        {!cartItem ? (
          <button
            onClick={handleAdd}
            className="flex items-center gap-1 px-4 py-1.5 border-2 border-rose-500 text-rose-600 rounded-xl text-sm font-bold hover:bg-rose-600 hover:text-white transition-all shadow-sm"
            data-testid={`add-to-cart-${item.id}`}
          >
            <Plus className="w-3.5 h-3.5" />
            ADD
          </button>
        ) : (
          <div className="flex items-center gap-1 border-2 border-rose-500 rounded-xl overflow-hidden">
            <button
              onClick={handleDecrease}
              className="w-8 h-8 flex items-center justify-center bg-rose-600 text-white hover:bg-rose-700 transition-colors"
              data-testid={`decrease-qty-${item.id}`}
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-8 text-center text-sm font-bold text-rose-600" data-testid={`item-qty-${item.id}`}>
              {cartItem.qty}
            </span>
            <button
              onClick={handleIncrease}
              className="w-8 h-8 flex items-center justify-center bg-rose-600 text-white hover:bg-rose-700 transition-colors"
              data-testid={`increase-qty-${item.id}`}
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
