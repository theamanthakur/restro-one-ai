# GILDED YARD - Premium Restaurant Ordering Page PRD

## Original Problem Statement
Create a premium restaurant ordering experience page (not the restaurant landing page). The ordering flow should feel like a luxury version of Zomato and Swiggy, optimized for mobile-first usage while providing an equally polished desktop experience.

## Architecture

### Tech Stack
- **Frontend**: React 19 + Tailwind CSS + Shadcn UI
- **State Management**: React Context (CartContext) with useReducer
- **Fonts**: Cabinet Grotesk (headings) + Manrope (body)
- **Icons**: Lucide React
- **Backend**: FastAPI (not used - frontend only app)

### File Structure
```
/app/frontend/src/
├── data/menuData.js          - All static data (menu, offers, packages, halls)
├── context/CartContext.jsx   - Cart state management
├── components/
│   ├── RestaurantHeader.jsx  - Hero banner + restaurant info
│   ├── OffersSection.jsx     - Offer banner cards
│   ├── CategoryNav.jsx       - Desktop sidebar + mobile tabs
│   ├── FoodItemCard.jsx      - Individual food item card
│   ├── MenuSection.jsx       - All menu categories + items
│   ├── PartyPackages.jsx     - Party food packages
│   ├── ReservationSection.jsx- Table + Hall reservation
│   ├── CartPanel.jsx         - Desktop sticky cart
│   ├── FloatingButtons.jsx   - WhatsApp + Call floating buttons
│   └── MobileCartBar.jsx     - Mobile sticky bottom cart
└── pages/OrderingPage.jsx    - Main page assembly
```

## Restaurant Info
- **Name**: GILDED YARD
- **Tagline**: Courtyard Restaurant & Bar
- **Address**: G-2, Central Park II, Sector 48, Gurugram
- **Phone**: +91 99588 91551
- **WhatsApp**: 919958891551
- **Hours**: 8:00 AM – 11:00 PM (Mon-Sun)
- **Rating**: 4.8★ (1,247 reviews)

## What's Been Implemented

### Completed (as of Feb 2026)
1. **Restaurant Header** - Hero image, name, rating, cuisine tags, open status, Call/WhatsApp/Order CTAs
2. **Offers Section** - 7 vibrant gradient offer cards (₹99 Meals, 50% OFF, BOGO, Free Delivery, Weekend Special, Family, Party)
3. **Category Navigation** - Sticky sidebar (desktop) + horizontal tab bar (mobile), 11 categories
4. **Food Menu** - 45+ items across all categories with images, veg indicators, prices, ratings, ADD/quantity controls
5. **Cart System** - Real-time cart with quantity controls, coupon codes, delivery charge logic, 5% GST, savings display
6. **Coupon Codes** - GILDED10 (10%), FLAT99 (flat ₹99), FIRST50 (50% max ₹200), FAMILY30 (30%), WEEKEND20 (20%)
7. **Party Packages** - 6 packages (Birthday, Anniversary, Family, Corporate, Kids, Bulk Catering) with add-to-cart
8. **Family Packs** - 4 family pack items in menu
9. **Table Reservation** - Date/time/guest/seating form → WhatsApp confirmation
10. **Hall Booking** - 3 halls (Garden Nook, Courtyard Hall, Grand Yard) with info + booking form → WhatsApp
11. **Floating Buttons** - WhatsApp (with cart summary) + Call buttons
12. **Mobile Cart Bar** - Fixed bottom bar with expandable mini-cart, coupon, checkout
13. **WhatsApp Order** - Auto-generated cart summary sent to +919958891551
14. **IntersectionObserver** - Auto-highlights active category while scrolling

## Design Decisions
- Primary brand: Rose/Crimson #E11D48
- Background: Warm cream #FCFAF8
- Offer accent: Amber #F59E0B
- Veg indicator: Green, Non-veg: Red (strict visual per FSSAI)
- Layout: 12-column grid on desktop (2 sidebar + 7 menu + 3 cart)

## Coupon Codes (Valid)
| Code | Discount | Min Order |
|------|----------|-----------|
| GILDED10 | 10% off | ₹0 |
| FLAT99 | ₹99 flat | ₹399 |
| FIRST50 | 50% (max ₹200) | ₹0 |
| FAMILY30 | 30% off | ₹800 |
| WEEKEND20 | 20% off | ₹0 |

## P0 Backlog (High Priority)
- [ ] Add more food item images (currently some categories share images)
- [ ] Biryani as a separate category
- [ ] Pizza / Rolls categories with items
- [ ] More drink options (Bar menu items)

## P1 Backlog (Medium Priority)
- [ ] Order tracking page
- [ ] Item customization (add-ons, spice level)
- [ ] Address input for delivery
- [ ] Item search functionality
- [ ] Recently ordered / Reorder section

## P2 Backlog (Low Priority)
- [ ] Reviews and ratings section
- [ ] Photo gallery lightbox
- [ ] Share order via WhatsApp
- [ ] Loyalty points display
- [ ] Estimated delivery time calculator
