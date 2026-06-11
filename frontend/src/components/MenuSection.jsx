import React, { useEffect, useRef } from 'react';
import FoodItemCard from './FoodItemCard';
import { MENU_ITEMS, CATEGORIES } from '../data/menuData';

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
    <div className="space-y-8" data-testid="menu-section">
      {CATEGORIES.map(cat => {
        const items = MENU_ITEMS.filter(i => i.category === cat.id);
        if (items.length === 0) return null;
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
              <span className="text-xs text-stone-400 font-medium">{items.length} items</span>
            </div>
            <div className="space-y-3">
              {items.map(item => (
                <FoodItemCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
