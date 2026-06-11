import React from 'react';
import { Users, Star, Plus, Check, Zap } from 'lucide-react';
import { PARTY_PACKAGES } from '../data/menuData';
import { useCart } from '../context/CartContext';

export default function PartyPackages() {
  const { items, addItem, updateQty, removeItem } = useCart();

  const handleAddPackage = (pkg) => {
    addItem({
      id: pkg.id,
      name: pkg.name,
      price: pkg.price,
      originalPrice: pkg.originalPrice,
      image: pkg.image,
      isVeg: false,
    });
  };

  return (
    <section className="py-10 bg-stone-50 border-t border-stone-100" id="party-packages" data-testid="party-packages-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-2">
          <Zap className="w-6 h-6 text-amber-500" />
          <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 font-display">Party Food Packages</h2>
        </div>
        <p className="text-stone-500 mb-8 ml-9">Curated food packages for every celebration — order now, celebrate later</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PARTY_PACKAGES.map(pkg => {
            const cartItem = items.find(i => i.id === pkg.id);
            const inCart = !!cartItem;

            return (
              <div
                key={pkg.id}
                className="bg-white rounded-2xl overflow-hidden border border-stone-100 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 duration-200"
                data-testid={`party-package-${pkg.id}`}
              >
                {/* Image */}
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={pkg.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  {/* Badge */}
                  <span className={`absolute top-3 left-3 text-white text-xs font-bold px-2.5 py-1 rounded-full ${pkg.badgeColor}`}>
                    {pkg.badge}
                  </span>
                  {/* Savings */}
                  <div className="absolute bottom-3 right-3 bg-green-500 text-white text-sm font-bold px-2.5 py-1 rounded-xl">
                    {pkg.savings}% OFF
                  </div>
                  {/* Serves */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1 text-white text-xs font-medium">
                    <Users className="w-3.5 h-3.5" />
                    <span>Serves {pkg.serves}{pkg.perPerson ? '+ (per person)' : ''}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="font-bold text-stone-900 mb-1 font-display">{pkg.name}</h3>
                  <p className="text-xs text-stone-500 mb-3">{pkg.desc}</p>

                  {/* Items included */}
                  <div className="space-y-1 mb-4">
                    {pkg.items.slice(0, 4).map((it, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <Check className="w-3 h-3 text-green-600 mt-0.5 flex-shrink-0" />
                        <span className="text-xs text-stone-600">{it}</span>
                      </div>
                    ))}
                    {pkg.items.length > 4 && (
                      <p className="text-xs text-stone-400 ml-5">+ {pkg.items.length - 4} more included</p>
                    )}
                  </div>

                  {/* Price & CTA */}
                  <div className="flex items-center justify-between pt-3 border-t border-stone-100">
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-extrabold text-stone-900">
                          ₹{pkg.price.toLocaleString()}
                        </span>
                        {pkg.perPerson && <span className="text-xs text-stone-500">/person</span>}
                      </div>
                      <span className="text-xs text-stone-400 line-through">₹{pkg.originalPrice.toLocaleString()}</span>
                    </div>
                    {!inCart ? (
                      <button
                        onClick={() => handleAddPackage(pkg)}
                        className="flex items-center gap-1.5 px-4 py-2 bg-rose-600 text-white rounded-xl text-sm font-bold hover:bg-rose-700 transition-colors shadow-sm"
                        data-testid={`add-party-package-${pkg.id}`}
                      >
                        <Plus className="w-4 h-4" />
                        Quick Add
                      </button>
                    ) : (
                      <div className="flex items-center gap-1 border-2 border-rose-500 rounded-xl overflow-hidden">
                        <button
                          onClick={() => {
                            if (cartItem.qty === 1) removeItem(pkg.id);
                            else updateQty(pkg.id, cartItem.qty - 1);
                          }}
                          className="w-8 h-8 bg-rose-600 text-white text-lg font-bold flex items-center justify-center"
                          data-testid={`decrease-pkg-${pkg.id}`}
                        >–</button>
                        <span className="w-7 text-center text-sm font-bold text-rose-600" data-testid={`pkg-qty-${pkg.id}`}>{cartItem.qty}</span>
                        <button
                          onClick={() => updateQty(pkg.id, cartItem.qty + 1)}
                          className="w-8 h-8 bg-rose-600 text-white text-lg font-bold flex items-center justify-center"
                          data-testid={`increase-pkg-${pkg.id}`}
                        >+</button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
