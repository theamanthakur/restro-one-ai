import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Star, Plus, Minus, Flame, Info } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { NUTRITION_DATA } from '../data/menuData';

const MacroBar = ({ label, value, max, color }) => (
  <div>
    <div className="flex justify-between text-xs mb-1">
      <span className="text-stone-500 font-medium">{label}</span>
      <span className="font-bold text-stone-700">{value}g</span>
    </div>
    <div className="h-2 bg-stone-100 rounded-full overflow-hidden">
      <div
        className={`h-full rounded-full ${color}`}
        style={{ width: `${Math.min((value / max) * 100, 100)}%` }}
      />
    </div>
  </div>
);

export default function FoodItemModal({ item, isOpen, onClose }) {
  const [tab, setTab] = useState('nutrition');
  const { items, addItem, updateQty, removeItem } = useCart();
  const cartItem = items.find(i => i.id === item?.id);

  if (!item) return null;

  const n = NUTRITION_DATA[item.id] || {
    calories: 280, protein: 10, carbs: 38, fat: 10, fiber: 3,
    portion: '1 serving (200g)',
    allergens: 'May contain Dairy, Gluten',
    ingredients: 'Fresh seasonal ingredients, aromatic spices, herbs',
    detailedDesc: item.desc,
  };

  const discount = item.originalPrice ? Math.round((1 - item.price / item.originalPrice) * 100) : 0;

  const handleAdd = () => addItem({ id: item.id, name: item.name, price: item.price, originalPrice: item.originalPrice, image: item.image, isVeg: item.isVeg });
  const handleIncrease = () => updateQty(item.id, (cartItem?.qty || 0) + 1);
  const handleDecrease = () => {
    if (cartItem?.qty === 1) removeItem(item.id);
    else updateQty(item.id, cartItem.qty - 1);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md p-0 overflow-hidden rounded-2xl gap-0 max-h-[90vh] overflow-y-auto" data-testid={`food-modal-${item.id}`}>
        {/* Image Header */}
        <div className="relative h-48 bg-stone-100 flex-shrink-0">
          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          {item.isBestseller && (
            <div className="absolute top-3 left-3 flex items-center gap-1 bg-amber-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
              <Flame className="w-3 h-3" /> BESTSELLER
            </div>
          )}
          {item.offer && (
            <div className="absolute top-3 right-3 bg-rose-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
              {item.offer}
            </div>
          )}
        </div>

        {/* Header Info */}
        <DialogHeader className="px-5 pt-4 pb-3">
          <div className="flex items-start gap-3">
            <div className={`mt-1 flex-shrink-0 w-4 h-4 border-2 rounded-sm flex items-center justify-center ${item.isVeg ? 'border-green-600' : 'border-red-600'}`}>
              <div className={`w-2 h-2 rounded-full ${item.isVeg ? 'bg-green-600' : 'bg-red-600'}`} />
            </div>
            <div className="flex-1">
              <DialogTitle className="text-lg font-bold text-stone-900 leading-snug font-display">{item.name}</DialogTitle>
              <div className="flex items-center gap-3 mt-1">
                <span className="flex items-center gap-1 text-xs font-semibold text-green-700 bg-green-50 px-2 py-0.5 rounded-md">
                  <Star className="w-3 h-3 fill-current" />{item.rating}
                </span>
                <span className="text-xs text-stone-500">{n.portion}</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xl font-extrabold text-stone-900">₹{item.price}</p>
              {discount > 0 && <p className="text-xs font-bold text-green-600">{discount}% OFF</p>}
            </div>
          </div>
        </DialogHeader>

        {/* Tabs */}
        <div className="flex border-b border-stone-100 px-5">
          {['nutrition', 'about'].map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`py-2.5 px-3 text-sm font-semibold border-b-2 transition-colors capitalize ${tab === t ? 'border-rose-500 text-rose-600' : 'border-transparent text-stone-500'}`}
            >
              {t === 'nutrition' ? 'Nutrition' : 'About'}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="px-5 py-4">
          {tab === 'nutrition' && (
            <div className="space-y-4">
              {/* Calories highlight */}
              <div className="bg-rose-50 border border-rose-100 rounded-xl p-4 text-center">
                <p className="text-3xl font-extrabold text-rose-600">{n.calories}</p>
                <p className="text-xs font-semibold text-rose-500 uppercase tracking-wide">Calories (kcal)</p>
              </div>
              {/* Macros */}
              <div className="space-y-3">
                <MacroBar label="Protein" value={n.protein} max={50} color="bg-blue-500" />
                <MacroBar label="Carbohydrates" value={n.carbs} max={100} color="bg-amber-500" />
                <MacroBar label="Fat" value={n.fat} max={50} color="bg-rose-500" />
                <MacroBar label="Dietary Fiber" value={n.fiber} max={25} color="bg-green-500" />
              </div>
              {/* Micro summary */}
              <div className="grid grid-cols-4 gap-2 pt-2">
                {[['Protein', `${n.protein}g`], ['Carbs', `${n.carbs}g`], ['Fat', `${n.fat}g`], ['Fiber', `${n.fiber}g`]].map(([l, v]) => (
                  <div key={l} className="bg-stone-50 rounded-xl p-2 text-center">
                    <p className="text-sm font-extrabold text-stone-800">{v}</p>
                    <p className="text-[10px] text-stone-500">{l}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'about' && (
            <div className="space-y-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-stone-400 mb-1.5">Description</p>
                <p className="text-sm text-stone-600 leading-relaxed">{n.detailedDesc || item.desc}</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-stone-400 mb-1.5">Ingredients</p>
                <p className="text-sm text-stone-600 leading-relaxed">{n.ingredients}</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-stone-400 mb-1.5">Allergen Information</p>
                <div className="flex flex-wrap gap-1.5">
                  {n.allergens.split(',').map(a => (
                    <span key={a.trim()} className="text-xs font-medium bg-amber-50 border border-amber-200 text-amber-700 px-2.5 py-1 rounded-full">{a.trim()}</span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-stone-400 mb-1.5">Portion Size</p>
                <p className="text-sm text-stone-600">{n.portion}</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer: Add to Cart */}
        <div className="px-5 pb-5 pt-3 border-t border-stone-100">
          {!cartItem ? (
            <button
              onClick={() => { handleAdd(); onClose(); }}
              className="w-full py-3 bg-rose-600 text-white rounded-xl font-bold text-sm hover:bg-rose-700 transition-colors"
              data-testid={`modal-add-to-cart-${item.id}`}
            >
              Add to Cart — ₹{item.price}
            </button>
          ) : (
            <div className="flex items-center justify-between bg-rose-50 rounded-xl px-4 py-2.5">
              <button onClick={handleDecrease} className="w-9 h-9 bg-rose-600 text-white rounded-lg flex items-center justify-center">
                <Minus className="w-4 h-4" />
              </button>
              <span className="font-extrabold text-rose-600 text-lg">{cartItem.qty}</span>
              <button onClick={handleIncrease} className="w-9 h-9 bg-rose-600 text-white rounded-lg flex items-center justify-center">
                <Plus className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
