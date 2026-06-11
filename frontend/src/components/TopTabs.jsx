import React from 'react';
import { UtensilsCrossed, PartyPopper, CalendarDays } from 'lucide-react';
import { useCart } from '../context/CartContext';

const TABS = [
  { id: 'order', label: 'Order Food', icon: UtensilsCrossed },
  { id: 'party', label: 'Party & Hall Booking', icon: PartyPopper },
  { id: 'reserve', label: 'Reserve Table', icon: CalendarDays },
];

export default function TopTabs({ activeTab, onTabChange }) {
  const { itemCount } = useCart();

  return (
    <div className="sticky top-0 z-40 bg-white border-b-2 border-stone-100 shadow-sm" data-testid="top-tabs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-1 py-2 overflow-x-auto scrollbar-hide">
          {TABS.map(tab => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`relative flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all whitespace-nowrap flex-shrink-0 ${
                  isActive
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'text-stone-600 hover:bg-rose-50 hover:text-rose-600'
                }`}
                data-testid={`top-tab-${tab.id}`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.id === 'order' && itemCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-amber-400 text-stone-900 text-[10px] font-extrabold rounded-full flex items-center justify-center shadow-sm">
                    {itemCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
