import React, { useState, useCallback } from 'react';
import RestaurantHeader from '../components/RestaurantHeader';
import OffersSection from '../components/OffersSection';
import CategoryNav from '../components/CategoryNav';
import MenuSection from '../components/MenuSection';
import CartPanel from '../components/CartPanel';
import PartyPackages from '../components/PartyPackages';
import ReservationSection from '../components/ReservationSection';
import FloatingButtons from '../components/FloatingButtons';
import MobileCartBar from '../components/MobileCartBar';
import TopTabs from '../components/TopTabs';

export default function OrderingPage() {
  const [activeTab, setActiveTab] = useState('order');
  const [activeCategory, setActiveCategory] = useState('recommended');

  const handleCategoryClick = (catId) => {
    setActiveCategory(catId);
    const el = document.getElementById(`cat-section-${catId}`);
    if (el) {
      const offset = 110;
      const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const handleOrderNow = () => {
    setActiveTab('order');
    setTimeout(() => {
      const el = document.getElementById('cat-section-recommended');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  const handleCategoryVisible = useCallback((catId) => {
    setActiveCategory(catId);
  }, []);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-stone-50" data-testid="ordering-page">
      {/* Restaurant Header */}
      <RestaurantHeader onOrderNow={handleOrderNow} />

      {/* Offers */}
      <OffersSection />

      {/* Top Tabs — sticky navigation */}
      <TopTabs activeTab={activeTab} onTabChange={handleTabChange} />

      {/* Tab: Order Food */}
      {activeTab === 'order' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start" data-testid="main-layout-grid">
            {/* Category Sidebar (desktop) + Mobile Tabs */}
            <CategoryNav activeCategory={activeCategory} onCategoryClick={handleCategoryClick} />

            {/* Menu Content */}
            <main className="lg:col-span-7">
              <MenuSection onCategoryVisible={handleCategoryVisible} />
            </main>

            {/* Desktop Cart Panel */}
            <CartPanel onBrowseMenu={handleOrderNow} />
          </div>
        </div>
      )}

      {/* Tab: Party & Hall Booking */}
      {activeTab === 'party' && (
        <div data-testid="party-tab-content">
          <PartyPackages />
        </div>
      )}

      {/* Tab: Reserve Table */}
      {activeTab === 'reserve' && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6" data-testid="reserve-tab-content">
          <ReservationSection />
        </div>
      )}

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400 text-center py-6 px-4 mt-8" data-testid="footer">
        <p className="font-display font-bold text-white text-lg mb-1">GILDED YARD</p>
        <p className="text-sm">G-2, Central Park II, Sector 48, Gurugram · Open 8 AM – 11 PM</p>
        <p className="text-xs mt-2 text-stone-500">© 2025 Gilded Yard. All rights reserved.</p>
      </footer>

      {/* Floating WhatsApp + Call */}
      <FloatingButtons />

      {/* Mobile Cart Bar */}
      <MobileCartBar />
    </div>
  );
}
