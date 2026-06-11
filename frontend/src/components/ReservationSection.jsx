import React, { useState } from 'react';
import { CalendarDays, Clock, Users, MapPin, Check, Phone } from 'lucide-react';
import { HALL_OPTIONS, RESTAURANT_INFO } from '../data/menuData';

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const TIME_SLOTS = ['08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM', '07:00 PM', '08:00 PM', '09:00 PM', '10:00 PM'];

export default function ReservationSection() {
  const [activeTab, setActiveTab] = useState('table');
  const [selectedHall, setSelectedHall] = useState(null);

  // Table Reservation state
  const [tableForm, setTableForm] = useState({
    name: '', phone: '', date: '', time: '', guests: '2', seating: 'Indoor'
  });

  // Hall Booking state
  const [hallForm, setHallForm] = useState({
    name: '', phone: '', date: '', time: '', guests: '', eventType: 'Birthday'
  });

  const today = new Date().toISOString().split('T')[0];

  const sendTableWhatsApp = () => {
    const msg = `Hi! I'd like to reserve a table at Gilded Yard.\n\n*Name:* ${tableForm.name}\n*Phone:* ${tableForm.phone}\n*Date:* ${tableForm.date}\n*Time:* ${tableForm.time}\n*Guests:* ${tableForm.guests}\n*Seating:* ${tableForm.seating}\n\nPlease confirm my reservation!`;
    window.open(`https://wa.me/${RESTAURANT_INFO.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const sendHallWhatsApp = (hallName) => {
    const msg = `Hi! I'd like to book the ${hallName} hall at Gilded Yard.\n\n*Name:* ${hallForm.name}\n*Phone:* ${hallForm.phone}\n*Event:* ${hallForm.eventType}\n*Date:* ${hallForm.date}\n*Time:* ${hallForm.time}\n*Expected guests:* ${hallForm.guests}\n\nPlease check availability and confirm!`;
    window.open(`https://wa.me/${RESTAURANT_INFO.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <section className="py-10 bg-white border-t border-stone-100" id="reservations" data-testid="reservation-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-2">
          <CalendarDays className="w-6 h-6 text-rose-500" />
          <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 font-display">Reservations</h2>
        </div>
        <p className="text-stone-500 mb-6 ml-9">Book a table or reserve a hall for your special occasion</p>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {[{ id: 'table', label: 'Table Reservation' }, { id: 'hall', label: 'Party Hall Booking' }].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-xl font-semibold text-sm transition-all ${activeTab === tab.id ? 'bg-rose-600 text-white shadow-sm' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'}`}
              data-testid={`reservation-tab-${tab.id}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Table Reservation Form */}
        {activeTab === 'table' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8" data-testid="table-reservation-form">
            <div className="bg-stone-50 rounded-2xl p-6 border border-stone-100">
              <h3 className="text-lg font-bold text-stone-800 mb-5 font-display">Reserve Your Table</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1.5 uppercase tracking-wide">Your Name</label>
                    <input
                      type="text"
                      placeholder="Full name"
                      value={tableForm.name}
                      onChange={e => setTableForm(p => ({ ...p, name: e.target.value }))}
                      className="w-full px-3 py-2.5 bg-white border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-50 transition-all"
                      data-testid="table-name-input"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1.5 uppercase tracking-wide">Phone</label>
                    <input
                      type="tel"
                      placeholder="+91 XXXXX"
                      value={tableForm.phone}
                      onChange={e => setTableForm(p => ({ ...p, phone: e.target.value }))}
                      className="w-full px-3 py-2.5 bg-white border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-50 transition-all"
                      data-testid="table-phone-input"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1.5 uppercase tracking-wide">
                      <CalendarDays className="inline w-3 h-3 mr-1" />Date
                    </label>
                    <input
                      type="date"
                      min={today}
                      value={tableForm.date}
                      onChange={e => setTableForm(p => ({ ...p, date: e.target.value }))}
                      className="w-full px-3 py-2.5 bg-white border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-50 transition-all"
                      data-testid="table-date-input"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1.5 uppercase tracking-wide">
                      <Clock className="inline w-3 h-3 mr-1" />Time
                    </label>
                    <select
                      value={tableForm.time}
                      onChange={e => setTableForm(p => ({ ...p, time: e.target.value }))}
                      className="w-full px-3 py-2.5 bg-white border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-50 transition-all"
                      data-testid="table-time-select"
                    >
                      <option value="">Select time</option>
                      {TIME_SLOTS.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1.5 uppercase tracking-wide">
                      <Users className="inline w-3 h-3 mr-1" />Guests
                    </label>
                    <select
                      value={tableForm.guests}
                      onChange={e => setTableForm(p => ({ ...p, guests: e.target.value }))}
                      className="w-full px-3 py-2.5 bg-white border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-50 transition-all"
                      data-testid="table-guests-select"
                    >
                      {['1', '2', '3', '4', '5', '6', '7', '8+'].map(n => <option key={n} value={n}>{n} {n === '1' ? 'guest' : 'guests'}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1.5 uppercase tracking-wide">Seating</label>
                    <select
                      value={tableForm.seating}
                      onChange={e => setTableForm(p => ({ ...p, seating: e.target.value }))}
                      className="w-full px-3 py-2.5 bg-white border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-50 transition-all"
                      data-testid="table-seating-select"
                    >
                      {['Indoor', 'Outdoor Courtyard', 'VIP Area', 'Garden Terrace'].map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>

                <button
                  onClick={sendTableWhatsApp}
                  disabled={!tableForm.name || !tableForm.date || !tableForm.time}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-green-500 text-white rounded-xl font-bold text-sm hover:bg-green-600 transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  data-testid="reserve-table-btn"
                >
                  <WhatsAppIcon />
                  Reserve Table via WhatsApp
                </button>
                <a
                  href={`tel:${RESTAURANT_INFO.phoneRaw}`}
                  className="w-full flex items-center justify-center gap-2 py-3 border-2 border-stone-200 text-stone-700 rounded-xl font-semibold text-sm hover:border-stone-400 transition-all"
                  data-testid="call-reserve-btn"
                >
                  <Phone className="w-4 h-4" />
                  Or Call to Reserve
                </a>
              </div>
            </div>

            {/* Info panel */}
            <div className="flex flex-col gap-4">
              <div className="bg-amber-50 border border-amber-100 rounded-2xl p-5">
                <h4 className="font-bold text-amber-800 mb-3">Reservation Info</h4>
                <div className="space-y-2 text-sm text-amber-700">
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-amber-600" /> Tables held for 15 mins after booked time</div>
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-amber-600" /> We'll confirm via WhatsApp/Call</div>
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-amber-600" /> Outdoor courtyard is weather-dependent</div>
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-amber-600" /> Groups of 8+ require advance notice</div>
                </div>
              </div>
              <div className="bg-stone-50 rounded-2xl p-5 border border-stone-100">
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="w-4 h-4 text-rose-500" />
                  <span className="font-semibold text-stone-800 text-sm">Find Us</span>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">{RESTAURANT_INFO.address}</p>
                <a href="https://maps.app.goo.gl/BR5AcsCmub9LxZe99" target="_blank" rel="noreferrer" className="mt-3 inline-block text-xs font-semibold text-rose-600 hover:text-rose-700 underline underline-offset-2" data-testid="get-directions-btn">
                  Get Directions on Maps
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Hall Booking */}
        {activeTab === 'hall' && (
          <div data-testid="hall-booking-section">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
              {HALL_OPTIONS.map(hall => (
                <div
                  key={hall.id}
                  onClick={() => setSelectedHall(hall)}
                  className={`bg-white rounded-2xl overflow-hidden border-2 cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-lg ${selectedHall?.id === hall.id ? 'border-rose-500 shadow-lg' : 'border-stone-100'}`}
                  data-testid={`hall-option-${hall.id}`}
                >
                  <div className="relative h-40 overflow-hidden">
                    <img src={hall.image} alt={hall.name} className="w-full h-full object-cover" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-3 left-3 text-white">
                      <p className="font-bold text-sm">{hall.name}</p>
                      <div className="flex items-center gap-1 text-xs opacity-90">
                        <Users className="w-3 h-3" />
                        <span>{hall.capacity}</span>
                      </div>
                    </div>
                    {selectedHall?.id === hall.id && (
                      <div className="absolute top-3 right-3 bg-rose-500 rounded-full p-1">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-stone-500 mb-2">{hall.desc}</p>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {hall.features.map(f => (
                        <span key={f} className="text-[10px] bg-stone-100 text-stone-600 px-2 py-0.5 rounded-full">{f}</span>
                      ))}
                    </div>
                    <div className="pt-2 border-t border-stone-100">
                      <span className="font-bold text-stone-900 text-lg">{hall.price}</span>
                      <span className="text-xs text-stone-400 ml-1">{hall.priceNote}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Hall Booking Form */}
            <div className="bg-stone-50 rounded-2xl p-6 border border-stone-100 max-w-2xl" data-testid="hall-booking-form">
              <h3 className="text-lg font-bold text-stone-800 mb-5 font-display">
                {selectedHall ? `Book: ${selectedHall.name}` : 'Select a hall above & fill details'}
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="Your Name" value={hallForm.name} onChange={e => setHallForm(p => ({ ...p, name: e.target.value }))} className="px-3 py-2.5 bg-white border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-50 transition-all" data-testid="hall-name-input" />
                <input type="tel" placeholder="Phone Number" value={hallForm.phone} onChange={e => setHallForm(p => ({ ...p, phone: e.target.value }))} className="px-3 py-2.5 bg-white border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-50 transition-all" data-testid="hall-phone-input" />
                <select value={hallForm.eventType} onChange={e => setHallForm(p => ({ ...p, eventType: e.target.value }))} className="px-3 py-2.5 bg-white border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-50 transition-all" data-testid="hall-event-type-select">
                  {['Birthday Party', 'Anniversary', 'Corporate Event', 'Family Gathering', 'Kids Party', 'Wedding Reception', 'Other'].map(e => <option key={e} value={e}>{e}</option>)}
                </select>
                <input type="number" placeholder="No. of guests" value={hallForm.guests} onChange={e => setHallForm(p => ({ ...p, guests: e.target.value }))} className="px-3 py-2.5 bg-white border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-50 transition-all" data-testid="hall-guests-input" />
                <input type="date" min={today} value={hallForm.date} onChange={e => setHallForm(p => ({ ...p, date: e.target.value }))} className="px-3 py-2.5 bg-white border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-50 transition-all" data-testid="hall-date-input" />
                <select value={hallForm.time} onChange={e => setHallForm(p => ({ ...p, time: e.target.value }))} className="px-3 py-2.5 bg-white border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-50 transition-all" data-testid="hall-time-select">
                  <option value="">Select time</option>
                  {TIME_SLOTS.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className="flex gap-3 mt-5">
                <button
                  onClick={() => selectedHall && sendHallWhatsApp(selectedHall.name)}
                  disabled={!selectedHall || !hallForm.name || !hallForm.date}
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-green-500 text-white rounded-xl font-bold text-sm hover:bg-green-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  data-testid="book-hall-whatsapp-btn"
                >
                  <WhatsAppIcon /> Check Availability via WhatsApp
                </button>
                <a href={`tel:${RESTAURANT_INFO.phoneRaw}`} className="flex items-center gap-2 px-5 py-3 border-2 border-stone-200 text-stone-700 rounded-xl font-semibold text-sm hover:border-stone-400 transition-all" data-testid="call-hall-btn">
                  <Phone className="w-4 h-4" /> Call
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
