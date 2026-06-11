import React from 'react';
import { Star, Clock, MapPin, Phone, ChevronDown } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

export default function RestaurantHeader({ onOrderNow }) {
  const waLink = `https://wa.me/${RESTAURANT_INFO.whatsapp}?text=${encodeURIComponent("Hi! I'd like to place an order at Gilded Yard. Can you help me?")}`;

  return (
    <div className="relative w-full" data-testid="restaurant-header">
      {/* Hero Image */}
      <div className="relative h-64 sm:h-80 lg:h-96 w-full overflow-hidden">
        <img
          src={RESTAURANT_INFO.heroImage}
          alt="Gilded Yard Courtyard"
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = "https://customer-assets.emergentagent.com/job_glided-yard-luxury/artifacts/3svh5vwj_Screenshot%202026-06-03%20at%201.52.59%E2%80%AFAM.png";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

        {/* Status Badge */}
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-wide ${RESTAURANT_INFO.isOpen ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`} data-testid="open-status-badge">
            {RESTAURANT_INFO.isOpen ? 'OPEN NOW' : 'CLOSED'}
          </span>
        </div>
      </div>

      {/* Info Card */}
      <div className="bg-white border-b border-stone-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            {/* Left: Restaurant Info */}
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-stone-900 tracking-tight font-display" data-testid="restaurant-name">
                  {RESTAURANT_INFO.name}
                </h1>
                <span className="text-xs font-semibold bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">Premium</span>
              </div>
              <p className="text-stone-500 text-sm font-medium mb-2">{RESTAURANT_INFO.tagline}</p>

              {/* Rating + Details */}
              <div className="flex flex-wrap items-center gap-3 text-sm text-stone-600 mb-3">
                <div className="flex items-center gap-1 bg-green-50 text-green-700 px-2 py-0.5 rounded-md font-semibold" data-testid="restaurant-rating">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span>{RESTAURANT_INFO.rating}</span>
                  <span className="text-green-600 font-normal">({RESTAURANT_INFO.reviewCount.toLocaleString()})</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-stone-400" />
                  <span>{RESTAURANT_INFO.deliveryTime}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-stone-400" />
                  <span className="truncate max-w-[200px]">Sector 48, Gurugram</span>
                </div>
              </div>

              {/* Cuisine Tags */}
              <div className="flex flex-wrap gap-1.5">
                {RESTAURANT_INFO.cuisines.map(c => (
                  <span key={c} className="px-2.5 py-0.5 bg-stone-100 text-stone-600 text-xs rounded-full font-medium">{c}</span>
                ))}
              </div>
            </div>

            {/* Right: CTAs */}
            <div className="flex flex-row sm:flex-col gap-2 sm:items-end">
              <a
                href={`tel:${RESTAURANT_INFO.phoneRaw}`}
                className="flex items-center gap-2 px-4 py-2.5 border-2 border-stone-200 text-stone-700 rounded-xl text-sm font-semibold hover:border-stone-400 hover:bg-stone-50 transition-all"
                data-testid="call-now-btn"
              >
                <Phone className="w-4 h-4" />
                <span>Call Now</span>
              </a>
              <a
                href={waLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 bg-green-500 text-white rounded-xl text-sm font-semibold hover:bg-green-600 transition-all shadow-sm"
                data-testid="whatsapp-order-btn"
              >
                <WhatsAppIcon />
                <span>WhatsApp Order</span>
              </a>
              <button
                onClick={onOrderNow}
                className="flex items-center gap-2 px-4 py-2.5 bg-rose-600 text-white rounded-xl text-sm font-semibold hover:bg-rose-700 transition-all shadow-sm"
                data-testid="order-online-btn"
              >
                <span>Order Online</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Hours */}
          <div className="mt-3 pt-3 border-t border-stone-100 flex items-center gap-2 text-xs text-stone-500">
            <Clock className="w-3.5 h-3.5" />
            <span>{RESTAURANT_INFO.days} &bull; {RESTAURANT_INFO.hours}</span>
            <span className="mx-2">|</span>
            <span>Min order ₹{RESTAURANT_INFO.minOrder}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
