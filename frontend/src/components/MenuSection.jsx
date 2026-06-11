import React, { useEffect, useRef } from 'react';
import { Plus, Minus, RotateCcw, TrendingUp, Sparkles } from 'lucide-react';
import FoodItemCard from './FoodItemCard';
import { MENU_ITEMS, CATEGORIES, ORDER_AGAIN_IDS, MOST_ORDERED_IDS, TODAYS_BEST_IDS } from '../data/menuData';
import { useCart } from '../context/CartContext';

const getItems = (ids) => ids.map(id => MENU_ITEMS.find(i => i.id === id)).filter(Boolean);

function MiniItemCard({ item }) {
  const { items, addItem, updateQty, removeItem } = useCart();
  const cartItem = items.find(i => i.id === item.id);

  const handleAdd = () => addItem({
    id: item.id, name: item.name, price: item.price,
    originalPrice: item.originalPrice, image: item.image, isVeg: item.isVeg,
  });

  return (
    <div
      className="flex-shrink-0 w-32 bg-white rounded-xl border border-stone-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow"
      data-testid={`mini-card-${item.id}`}
    >
      <div className="relative h-20">
        <img src={item.image} alt={item.name} className="w-full h-full object-cover" loading="lazy" />
        <div className={`absolute top-1 left-1 w-3 h-3 border-2 rounded-sm flex items-center justify-center bg-white ${item.isVeg ? 'border-green-600' : 'border-red-600'}`}>
          <div className={`w-1.5 h-1.5 rounded-full ${item.isVeg ? 'bg-green-600' : 'bg-red-600'}`} />
        </div>
        {item.offer && (
          <div className="absolute bottom-0 left-0 right-0 bg-rose-600/85 text-white text-[8px] font-bold py-0.5 text-center">
            {item.offer}
          </div>
        )}
      </div>
      <div className="p-2">
        <p className="text-xs font-semibold text-stone-800 line-clamp-2 leading-snug mb-1.5" style={{ minHeight: '2.5rem' }}>
          {item.name}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-stone-900">₹{item.price}</span>
          {!cartItem ? (
            <button
              onClick={handleAdd}
              className="w-6 h-6 flex items-center justify-center border-2 border-rose-500 rounded-lg text-rose-600 hover:bg-rose-600 hover:text-white transition-all"
              data-testid={`mini-add-${item.id}`}
            >
              <Plus className="w-3 h-3" />
            </button>
          ) : (
            <div className="flex items-center border border-rose-500 rounded-lg overflow-hidden">
              <button
                onClick={() => { if (cartItem.qty === 1) removeItem(item.id); else updateQty(item.id, cartItem.qty - 1); }}
                className="w-5 h-5 bg-rose-600 text-white flex items-center justify-center text-xs"
                data-testid={`mini-decrease-${item.id}`}
              >
                <Minus className="w-2.5 h-2.5" />
              </button>
              <span className="w-4 text-center text-[10px] font-bold text-rose-600">{cartItem.qty}</span>
              <button
                onClick={() => updateQty(item.id, cartItem.qty + 1)}
                className="w-5 h-5 bg-rose-600 text-white flex items-center justify-center text-xs"
                data-testid={`mini-increase-${item.id}`}
              >
                <Plus className="w-2.5 h-2.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SpecialSection({ title, Icon, iconColor, badge, badgeClass, items }) {
  return (
    <div className="mb-6 -mx-1 px-1" data-testid={`special-section-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex items-center gap-2 mb-3">
        <div className={`w-6 h-6 rounded-lg flex items-center justify-center ${iconColor}`}>
          <Icon className="w-3.5 h-3.5 text-white" />
        </div>
        <h2 className="text-sm font-bold text-stone-800 uppercase tracking-wide">{title}</h2>
        {badge && (
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${badgeClass}`}>{badge}</span>
        )}
      </div>
      <div
        className="flex gap-3 overflow-x-auto pb-2"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {items.map(item => <MiniItemCard key={item.id} item={item} />)}
      </div>
    </div>
  );
}

export default function MenuSection({ onCategoryVisible }) {
  const sectionRefs = useRef({});

  useEffect(() => {
    const observers = [];
    CATEGORIES.forEach(cat => {
      const el = sectionRefs.current[cat.id];
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) onCategoryVisible(cat.id);
        },
        { rootMargin: '-10% 0px -80% 0px', threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach(o => o.disconnect());
  }, [onCategoryVisible]);

  return (
    <div className="space-y-2" data-testid="menu-section">

      {/* Special Sections */}
      <div className="bg-stone-50 rounded-2xl p-4 mb-4 space-y-4">
        <SpecialSection
          title="Order Again"
          Icon={RotateCcw}
          iconColor="bg-violet-500"
          badge="YOUR PICKS"
          badgeClass="bg-violet-100 text-violet-700"
          items={getItems(ORDER_AGAIN_IDS)}
        />
        <SpecialSection
          title="Most Ordered"
          Icon={TrendingUp}
          iconColor="bg-rose-500"
          badge="TRENDING"
          badgeClass="bg-rose-100 text-rose-600"
          items={getItems(MOST_ORDERED_IDS)}
        />
        <SpecialSection
          title="Today's Best"
          Icon={Sparkles}
          iconColor="bg-amber-500"
          badge="CHEF'S PICK"
          badgeClass="bg-amber-100 text-amber-700"
          items={getItems(TODAYS_BEST_IDS)}
        />
      </div>

      {/* Full Menu by Category */}
      <div className="space-y-8">
        {CATEGORIES.map(cat => {
          const catItems = MENU_ITEMS.filter(i => i.category === cat.id);
          if (catItems.length === 0) return null;
          return (
            <div
              key={cat.id}
              id={`cat-section-${cat.id}`}
              ref={el => (sectionRefs.current[cat.id] = el)}
              data-testid={`menu-category-${cat.id}`}
            >
              <div className="flex items-center gap-3 mb-4">
                <h2 className="text-xl font-bold text-stone-800 font-display">{cat.name}</h2>
                <div className="flex-1 h-px bg-stone-100" />
                <span className="text-xs text-stone-400 font-medium">{catItems.length} item{catItems.length !== 1 ? 's' : ''}</span>
              </div>
              <div className="space-y-3">
                {catItems.map(item => (
                  <FoodItemCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
