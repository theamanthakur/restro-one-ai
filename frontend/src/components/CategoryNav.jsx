import React, { useRef, useEffect } from 'react';
import { ThumbsUp, Flame, UtensilsCrossed, ChefHat, Soup, Sandwich, Cookie, GlassWater, Coffee, IceCream2, Users, Tag, Heart } from 'lucide-react';
import { CATEGORIES } from '../data/menuData';

const ICON_MAP = { ThumbsUp, Flame, UtensilsCrossed, ChefHat, Soup, Sandwich, Cookie, GlassWater, Coffee, IceCream2, Users, Tag, Heart };

export default function CategoryNav({ activeCategory, onCategoryClick }) {
  const mobileRef = useRef(null);

  // Auto-scroll the active tab into view on mobile
  useEffect(() => {
    if (mobileRef.current) {
      const activeEl = mobileRef.current.querySelector(`[data-cat-id="${activeCategory}"]`);
      if (activeEl) {
        activeEl.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
      }
    }
  }, [activeCategory]);

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block lg:col-span-2 sticky top-4 self-start" data-testid="category-sidebar">
        <div className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden">
          <div className="px-3 py-3 border-b border-stone-100">
            <p className="text-xs font-bold uppercase tracking-widest text-stone-400">Menu</p>
          </div>
          <nav className="py-2 max-h-[calc(100vh-120px)] overflow-y-auto">
            {CATEGORIES.map((cat) => {
              const Icon = ICON_MAP[cat.icon] || ChefHat;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => onCategoryClick(cat.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 text-left transition-all text-sm font-medium ${
                    isActive
                      ? 'bg-rose-50 text-rose-600 border-r-2 border-rose-500'
                      : 'text-stone-600 hover:bg-stone-50 hover:text-stone-900'
                  }`}
                  data-testid={`category-btn-${cat.id}`}
                >
                  <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-rose-500' : 'text-stone-400'}`} />
                  <span className="truncate">{cat.name}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Mobile Tab Bar */}
      <div
        className="lg:hidden sticky top-[52px] z-30 bg-white border-b border-stone-100 shadow-sm"
        data-testid="mobile-category-tabs"
      >
        <div
          ref={mobileRef}
          className="flex gap-2 overflow-x-auto px-4 py-2 scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {CATEGORIES.map((cat) => {
            const Icon = ICON_MAP[cat.icon] || ChefHat;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                data-cat-id={cat.id}
                onClick={() => onCategoryClick(cat.id)}
                className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
                data-testid={`mobile-category-btn-${cat.id}`}
              >
                <Icon className="w-3 h-3" />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
