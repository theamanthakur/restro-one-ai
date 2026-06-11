import React, { useRef } from 'react';
import { Tag, Percent, Gift, Truck, Star, Users, PartyPopper, ChevronLeft, ChevronRight } from 'lucide-react';
import { OFFERS } from '../data/menuData';
import { useCart } from '../context/CartContext';

const ICON_MAP = { Tag, Percent, Gift, Truck, Star, Users, PartyPopper };

export default function OffersSection() {
  const { applyCoupon } = useCart();
  const scrollRef = useRef(null);

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 260, behavior: 'smooth' });
    }
  };

  const handleApply = (code, e) => {
    if (!code) return;
    applyCoupon(code);
    const btn = e.currentTarget;
    btn.textContent = 'Applied!';
    btn.className = btn.className.replace('bg-white/20', 'bg-white/40');
    setTimeout(() => {
      if (btn) {
        btn.textContent = 'Apply';
        btn.className = btn.className.replace('bg-white/40', 'bg-white/20');
      }
    }, 2000);
  };

  return (
    <section className="bg-stone-50 py-4 border-b border-stone-100" data-testid="offers-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold text-stone-800 font-display">Offers & Deals</h2>
          <div className="hidden sm:flex items-center gap-1">
            <button onClick={() => scroll(-1)} className="p-1.5 rounded-full bg-stone-200 hover:bg-stone-300 transition-colors" data-testid="offers-scroll-left">
              <ChevronLeft className="w-4 h-4 text-stone-600" />
            </button>
            <button onClick={() => scroll(1)} className="p-1.5 rounded-full bg-stone-200 hover:bg-stone-300 transition-colors" data-testid="offers-scroll-right">
              <ChevronRight className="w-4 h-4 text-stone-600" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-3 overflow-x-auto scrollbar-hide pb-2 snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {OFFERS.map((offer) => {
            const Icon = ICON_MAP[offer.icon] || Tag;
            const textColor = offer.textDark ? 'text-gray-900' : 'text-white';
            const subColor = offer.textDark ? 'text-gray-700' : 'text-white/80';
            const badgeColor = offer.textDark ? 'bg-black/10 text-gray-800' : 'bg-white/20 text-white';

            return (
              <div
                key={offer.id}
                className={`flex-shrink-0 w-60 snap-start rounded-2xl bg-gradient-to-br ${offer.gradient} p-4 relative overflow-hidden cursor-pointer hover:-translate-y-0.5 transition-transform`}
                data-testid={`offer-card-${offer.id}`}
              >
                {/* Background decoration */}
                <div className="absolute -right-6 -top-6 w-20 h-20 rounded-full bg-white/10" />
                <div className="absolute -right-2 -bottom-6 w-14 h-14 rounded-full bg-white/10" />

                <div className="relative">
                  <div className="flex items-start justify-between mb-2">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${badgeColor}`}>{offer.badge}</span>
                    <Icon className={`w-5 h-5 ${textColor} opacity-80`} />
                  </div>
                  <p className={`text-xl font-extrabold ${textColor} mb-0.5`}>{offer.title}</p>
                  <p className={`text-xs ${subColor} mb-3 leading-tight`}>{offer.subtitle}</p>
                  {offer.code && (
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-mono font-bold px-2 py-1 rounded-md bg-white/20 ${textColor}`}>{offer.code}</span>
                      <button
                        onClick={(e) => handleApply(offer.code, e)}
                        className={`text-xs font-bold px-3 py-1 rounded-md bg-white/20 ${textColor} hover:bg-white/30 transition-colors`}
                        data-testid={`apply-offer-${offer.id}`}
                      >
                        Apply
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
