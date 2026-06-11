export const RESTAURANT_INFO = {
  name: "GILDED YARD",
  tagline: "Courtyard Restaurant & Bar",
  address: "G-2, Central Park II, Sector 48, Gurugram, Haryana 122101",
  phone: "+91 99588 91551",
  phoneRaw: "919958891551",
  whatsapp: "919958891551",
  hours: "8:00 AM – 11:00 PM",
  days: "Monday – Sunday",
  rating: 4.8,
  reviewCount: 1247,
  cuisines: ["South Indian", "North Indian", "Chinese", "Street Food", "Bar"],
  isOpen: true,
  heroImage: "https://codeintelailabs.com/gilded-yard/images/hero.png",
  deliveryTime: "30–45 mins",
  minOrder: 200,
};

export const COUPONS = {
  GILDED10: { discount: 10, type: 'percent', desc: '10% off on your order', minOrder: 0 },
  FLAT99: { discount: 99, type: 'flat', desc: 'Flat ₹99 off on orders above ₹399', minOrder: 399 },
  FIRST50: { discount: 50, type: 'percent', maxDiscount: 200, desc: '50% off, max ₹200', minOrder: 0 },
  FAMILY30: { discount: 30, type: 'percent', desc: '30% off on orders above ₹800', minOrder: 800 },
  WEEKEND20: { discount: 20, type: 'percent', desc: '20% off every weekend', minOrder: 0 },
};

export const OFFERS = [
  { id: 'flat99', title: '₹99 Meals', subtitle: 'Selected items starting at just ₹99', badge: 'LIMITED', gradient: 'from-rose-500 to-orange-500', code: 'FLAT99', icon: 'Tag' },
  { id: 'half50', title: '50% OFF', subtitle: 'On your first order. Max discount ₹200', badge: 'FIRST ORDER', gradient: 'from-violet-600 to-purple-500', code: 'FIRST50', icon: 'Percent' },
  { id: 'bogo', title: 'Buy 1 Get 1', subtitle: 'Free on Momos & Dosas today', badge: 'TODAY ONLY', gradient: 'from-amber-500 to-yellow-400', code: 'BOGO', icon: 'Gift', textDark: true },
  { id: 'freedel', title: 'Free Delivery', subtitle: 'On all orders above ₹499', badge: 'AUTO APPLIED', gradient: 'from-emerald-500 to-green-400', code: null, icon: 'Truck', textDark: true },
  { id: 'weekend', title: 'Weekend Special', subtitle: '20% off every Sat & Sun', badge: 'WEEKEND', gradient: 'from-sky-500 to-blue-500', code: 'WEEKEND20', icon: 'Star', textDark: true },
  { id: 'family', title: 'Family Combos', subtitle: '30% off on Family Pack orders above ₹800', badge: 'FAMILY', gradient: 'from-pink-500 to-rose-400', code: 'FAMILY30', icon: 'Users' },
  { id: 'party', title: 'Party Catering', subtitle: '35% off on bulk catering orders', badge: 'BULK ORDER', gradient: 'from-orange-600 to-amber-500', code: 'PARTY35', icon: 'PartyPopper', textDark: true },
];

export const CATEGORIES = [
  { id: 'recommended', name: 'Recommended', icon: 'ThumbsUp' },
  { id: 'bestsellers', name: 'Bestsellers', icon: 'Flame' },
  { id: 'south-indian', name: 'South Indian', icon: 'UtensilsCrossed' },
  { id: 'chinese', name: 'Chinese & Momos', icon: 'ChefHat' },
  { id: 'north-indian', name: 'North Indian', icon: 'Soup' },
  { id: 'shawarma', name: 'Shawarma', icon: 'Sandwich' },
  { id: 'snacks', name: 'Snacks & Chaat', icon: 'Cookie' },
  { id: 'beverages', name: 'Beverages', icon: 'GlassWater' },
  { id: 'coffee', name: 'Coffee', icon: 'Coffee' },
  { id: 'desserts', name: 'Desserts', icon: 'IceCream2' },
  { id: 'family-packs', name: 'Family Packs', icon: 'Users' },
];

const DOSA = "https://images.unsplash.com/photo-1743615467363-250466982515?crop=entropy&cs=srgb&fm=jpg&w=400&q=80";
const MOMOS = "https://images.unsplash.com/photo-1563245372-f21724e3856d?crop=entropy&cs=srgb&fm=jpg&w=400&q=80";
const BUTTER_CHICKEN = "https://images.unsplash.com/photo-1705174427925-744646e72117?crop=entropy&cs=srgb&fm=jpg&w=400&q=80";
const BIRYANI = "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?crop=entropy&cs=srgb&fm=jpg&w=400&q=80";
const SHAWARMA = "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?crop=entropy&cs=srgb&fm=jpg&w=400&q=80";
const PAV_BHAJI = "https://images.unsplash.com/photo-1653855301179-84e9f58f28bf?crop=entropy&cs=srgb&fm=jpg&w=400&q=80";
const WAFFLES = "https://images.unsplash.com/photo-1562513872-634b8fae6dbe?crop=entropy&cs=srgb&fm=jpg&w=400&q=80";
const JUICE = "https://images.unsplash.com/photo-1603569283847-aa295f0d016a?crop=entropy&cs=srgb&fm=jpg&w=400&q=80";
const PANEER = "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?crop=entropy&cs=srgb&fm=jpg&w=400&q=80";
const COFFEE_IMG = "https://images.unsplash.com/photo-1509042239860-f550ce710b93?crop=entropy&cs=srgb&fm=jpg&w=400&q=80";
const PANI_PURI = "https://images.unsplash.com/photo-1554978991-33ef7f31d658?crop=entropy&cs=srgb&fm=jpg&w=400&q=80";

export const MENU_ITEMS = [
  { id: 'rec-1', name: 'Ghee Roast Dosa', desc: 'Crispy dosa with aromatic ghee, chutneys & sambar', price: 180, originalPrice: 220, isVeg: true, category: 'recommended', image: DOSA, rating: 4.8, isBestseller: true, offer: '18% OFF' },
  { id: 'rec-2', name: 'Chilli Momos', desc: 'Steamed momos tossed in fiery chilli garlic sauce', price: 160, originalPrice: 200, isVeg: false, category: 'recommended', image: MOMOS, rating: 4.6, isBestseller: true, offer: '20% OFF' },
  { id: 'rec-3', name: 'Dal Makhani', desc: 'Slow-cooked black lentils in rich buttery tomato gravy', price: 220, originalPrice: 280, isVeg: true, category: 'recommended', image: BIRYANI, rating: 4.9, isBestseller: true, offer: '21% OFF' },
  { id: 'rec-4', name: 'Classic Shawarma', desc: 'Juicy chicken with garlic sauce in warm pita bread', price: 150, originalPrice: 180, isVeg: false, category: 'recommended', image: SHAWARMA, rating: 4.7, isBestseller: false, offer: '17% OFF' },
  { id: 'rec-5', name: 'Pav Bhaji', desc: 'Mumbai-style spiced vegetable mash with buttered pav', price: 140, originalPrice: 170, isVeg: true, category: 'recommended', image: PAV_BHAJI, rating: 4.5, isBestseller: false, offer: null },
  
  { id: 'best-1', name: 'Belgian Waffles', desc: 'Crispy waffles with 2 scoops of ice cream & chocolate drizzle', price: 220, originalPrice: 280, isVeg: true, category: 'bestsellers', image: WAFFLES, rating: 4.8, isBestseller: true, offer: '21% OFF' },
  { id: 'best-2', name: 'Paneer Tikka', desc: 'Marinated cottage cheese grilled in tandoor with bell peppers', price: 280, originalPrice: 350, isVeg: true, category: 'bestsellers', image: PANEER, rating: 4.7, isBestseller: true, offer: '20% OFF' },
  { id: 'best-3', name: 'Chicken Biryani', desc: 'Aromatic basmati rice layered with spiced chicken', price: 340, originalPrice: 420, isVeg: false, category: 'bestsellers', image: BIRYANI, rating: 4.8, isBestseller: true, offer: '19% OFF' },
  { id: 'best-4', name: 'Butter Chicken', desc: 'Tender chicken in velvety tomato-butter gravy, best with naan', price: 320, originalPrice: 400, isVeg: false, category: 'bestsellers', image: BUTTER_CHICKEN, rating: 4.8, isBestseller: true, offer: '20% OFF' },

  { id: 'si-1', name: 'Ghee Roast Dosa', desc: 'Crispy dosa roasted in ghee, served with chutneys & sambar', price: 180, originalPrice: 220, isVeg: true, category: 'south-indian', image: DOSA, rating: 4.8, isBestseller: true, offer: '18% OFF' },
  { id: 'si-2', name: 'Masala Dosa', desc: 'Classic dosa filled with spiced potato masala & onion', price: 160, originalPrice: 200, isVeg: true, category: 'south-indian', image: DOSA, rating: 4.6, isBestseller: false, offer: '20% OFF' },
  { id: 'si-3', name: 'Idli Vada Sambar', desc: 'Fluffy idlis & crispy vadas with sambar and fresh chutneys', price: 120, originalPrice: 150, isVeg: true, category: 'south-indian', image: DOSA, rating: 4.5, isBestseller: false, offer: null },
  { id: 'si-4', name: 'Uttapam', desc: 'Thick rice pancake with toppings of onion, tomato & green chilli', price: 150, originalPrice: 180, isVeg: true, category: 'south-indian', image: DOSA, rating: 4.4, isBestseller: false, offer: null },
  { id: 'si-5', name: 'Filter Coffee', desc: 'Traditional South Indian filter coffee served in davara tumbler', price: 80, originalPrice: 100, isVeg: true, category: 'south-indian', image: COFFEE_IMG, rating: 4.7, isBestseller: true, offer: null },

  { id: 'ch-1', name: 'Steamed Momos (Veg)', desc: 'Delicate steamed dumplings filled with spiced vegetables', price: 140, originalPrice: 180, isVeg: true, category: 'chinese', image: MOMOS, rating: 4.5, isBestseller: false, offer: '22% OFF' },
  { id: 'ch-2', name: 'Chilli Momos', desc: 'Pan-fried momos tossed in fiery chilli sauce with bell peppers', price: 160, originalPrice: 200, isVeg: false, category: 'chinese', image: MOMOS, rating: 4.6, isBestseller: true, offer: '20% OFF' },
  { id: 'ch-3', name: 'Fried Momos (Veg)', desc: 'Golden fried momos stuffed with veggies, served with dipping sauce', price: 160, originalPrice: 200, isVeg: true, category: 'chinese', image: MOMOS, rating: 4.5, isBestseller: false, offer: null },
  { id: 'ch-4', name: 'Thukpa Noodle Bowl', desc: 'Tibetan-style noodle soup with vegetables in aromatic broth', price: 200, originalPrice: 250, isVeg: true, category: 'chinese', image: MOMOS, rating: 4.4, isBestseller: false, offer: null },
  { id: 'ch-5', name: 'Chicken Momos (6 pcs)', desc: 'Juicy chicken-filled steamed dumplings with tangy sauce', price: 200, originalPrice: 250, isVeg: false, category: 'chinese', image: MOMOS, rating: 4.7, isBestseller: true, offer: '20% OFF' },

  { id: 'ni-1', name: 'Dal Makhani', desc: 'Slow-cooked black lentils in rich buttery tomato gravy', price: 220, originalPrice: 280, isVeg: true, category: 'north-indian', image: BIRYANI, rating: 4.9, isBestseller: true, offer: '21% OFF' },
  { id: 'ni-2', name: 'Paneer Tikka', desc: 'Marinated cottage cheese grilled in tandoor with bell peppers', price: 280, originalPrice: 350, isVeg: true, category: 'north-indian', image: PANEER, rating: 4.7, isBestseller: true, offer: '20% OFF' },
  { id: 'ni-3', name: 'Butter Chicken', desc: 'Tender chicken in velvety tomato-butter gravy, best with naan', price: 320, originalPrice: 400, isVeg: false, category: 'north-indian', image: BUTTER_CHICKEN, rating: 4.8, isBestseller: true, offer: '20% OFF' },
  { id: 'ni-4', name: 'Peshwari Naan', desc: 'Stuffed naan with nuts and coconut, baked in tandoor', price: 80, originalPrice: 100, isVeg: true, category: 'north-indian', image: BIRYANI, rating: 4.5, isBestseller: false, offer: null },
  { id: 'ni-5', name: 'Shahi Paneer', desc: 'Cottage cheese cubes in a royal cashew and cream sauce', price: 260, originalPrice: 320, isVeg: true, category: 'north-indian', image: PANEER, rating: 4.6, isBestseller: false, offer: null },
  { id: 'ni-6', name: 'Chicken Biryani', desc: 'Aromatic basmati rice layered with spiced chicken & fried onions', price: 340, originalPrice: 420, isVeg: false, category: 'north-indian', image: BIRYANI, rating: 4.8, isBestseller: true, offer: '19% OFF' },

  { id: 'sh-1', name: 'Classic Chicken Shawarma', desc: 'Juicy marinated chicken with garlic sauce in soft pita', price: 150, originalPrice: 180, isVeg: false, category: 'shawarma', image: SHAWARMA, rating: 4.7, isBestseller: true, offer: '17% OFF' },
  { id: 'sh-2', name: 'Special Shawarma Wrap', desc: 'Extra spiced chicken with pickles, hummus & crispy fries', price: 180, originalPrice: 220, isVeg: false, category: 'shawarma', image: SHAWARMA, rating: 4.6, isBestseller: false, offer: '18% OFF' },
  { id: 'sh-3', name: 'Falafel Wrap', desc: 'Crispy falafel balls with tahini, lettuce & pickled veggies', price: 140, originalPrice: 180, isVeg: true, category: 'shawarma', image: SHAWARMA, rating: 4.5, isBestseller: false, offer: '22% OFF' },
  { id: 'sh-4', name: 'Mezze Platter', desc: 'Hummus, falafel, pita, tabbouleh & baba ganoush for sharing', price: 320, originalPrice: 400, isVeg: true, category: 'shawarma', image: SHAWARMA, rating: 4.7, isBestseller: false, offer: '20% OFF' },

  { id: 'sn-1', name: 'Pani Puri (6 pcs)', desc: 'Crispy puris filled with spiced potato & tangy tamarind water', price: 80, originalPrice: 100, isVeg: true, category: 'snacks', image: PANI_PURI, rating: 4.6, isBestseller: false, offer: null },
  { id: 'sn-2', name: 'Papdi Chaat', desc: 'Crunchy papdis topped with yogurt, chutneys & chaat masala', price: 100, originalPrice: 130, isVeg: true, category: 'snacks', image: PANI_PURI, rating: 4.5, isBestseller: false, offer: null },
  { id: 'sn-3', name: 'Pav Bhaji', desc: 'Spiced vegetable mash with buttered pav, onions & coriander', price: 140, originalPrice: 170, isVeg: true, category: 'snacks', image: PAV_BHAJI, rating: 4.5, isBestseller: true, offer: null },
  { id: 'sn-4', name: 'Bhel Puri', desc: 'Puffed rice tossed with veggies, sev & tangy chutneys', price: 90, originalPrice: 110, isVeg: true, category: 'snacks', image: PANI_PURI, rating: 4.4, isBestseller: false, offer: null },
  { id: 'sn-5', name: 'Vada Pav (2 pcs)', desc: "Mumbai's favourite — crispy potato vada in soft bun", price: 70, originalPrice: 90, isVeg: true, category: 'snacks', image: PAV_BHAJI, rating: 4.3, isBestseller: false, offer: null },

  { id: 'bev-1', name: 'Cold Pressed Juice', desc: 'Fresh fruits cold-pressed to preserve nutrients & flavour', price: 180, originalPrice: 220, isVeg: true, category: 'beverages', image: JUICE, rating: 4.7, isBestseller: true, offer: '18% OFF' },
  { id: 'bev-2', name: 'Mango Power Smoothie', desc: 'Alphonso mango blended with yogurt and honey', price: 160, originalPrice: 200, isVeg: true, category: 'beverages', image: JUICE, rating: 4.6, isBestseller: false, offer: null },
  { id: 'bev-3', name: 'Lemonade', desc: 'Fresh lemon juice with mint, honey and sparkling water', price: 100, originalPrice: 120, isVeg: true, category: 'beverages', image: JUICE, rating: 4.5, isBestseller: false, offer: null },
  { id: 'bev-4', name: 'Coconut Water', desc: 'Refreshing natural coconut water served chilled', price: 120, originalPrice: 150, isVeg: true, category: 'beverages', image: JUICE, rating: 4.6, isBestseller: false, offer: null },

  { id: 'cof-1', name: 'South Indian Filter', desc: 'Traditional decoction coffee with frothy milk, served hot', price: 80, originalPrice: 100, isVeg: true, category: 'coffee', image: COFFEE_IMG, rating: 4.8, isBestseller: true, offer: null },
  { id: 'cof-2', name: 'Cold Brew', desc: '18-hour cold steeped coffee concentrate served over ice', price: 150, originalPrice: 190, isVeg: true, category: 'coffee', image: COFFEE_IMG, rating: 4.7, isBestseller: false, offer: null },
  { id: 'cof-3', name: 'Cappuccino', desc: 'Rich espresso topped with velvety steamed milk foam', price: 120, originalPrice: 150, isVeg: true, category: 'coffee', image: COFFEE_IMG, rating: 4.6, isBestseller: false, offer: null },
  { id: 'cof-4', name: 'Iced Latte', desc: 'Smooth espresso with cold milk poured over ice', price: 140, originalPrice: 170, isVeg: true, category: 'coffee', image: COFFEE_IMG, rating: 4.5, isBestseller: false, offer: null },

  { id: 'des-1', name: 'Belgian Waffles', desc: 'Crispy waffles with 2 scoops of ice cream & chocolate drizzle', price: 220, originalPrice: 280, isVeg: true, category: 'desserts', image: WAFFLES, rating: 4.8, isBestseller: true, offer: '21% OFF' },
  { id: 'des-2', name: 'Artisan Ice Cream (3 scoops)', desc: 'Chef-crafted artisan ice cream of your choice, 3 scoops', price: 180, originalPrice: 220, isVeg: true, category: 'desserts', image: WAFFLES, rating: 4.7, isBestseller: false, offer: null },
  { id: 'des-3', name: 'Sundae Bowl', desc: 'Ice cream sundae with caramel, nuts, sprinkles & whipped cream', price: 240, originalPrice: 300, isVeg: true, category: 'desserts', image: WAFFLES, rating: 4.6, isBestseller: false, offer: '20% OFF' },
  { id: 'des-4', name: 'Choco Lava Cake', desc: 'Warm chocolate cake with gooey melting center, served with vanilla ice cream', price: 200, originalPrice: 250, isVeg: true, category: 'desserts', image: WAFFLES, rating: 4.8, isBestseller: true, offer: '20% OFF' },

  { id: 'fp-1', name: 'South Indian Family Feast', desc: 'Ghee Roast Dosa (6), Idli Vada (4 servings), Filter Coffee (4)', price: 680, originalPrice: 900, isVeg: true, category: 'family-packs', image: DOSA, rating: 4.8, isBestseller: true, offer: '24% OFF', serves: 4 },
  { id: 'fp-2', name: 'North Indian Family Platter', desc: 'Dal Makhani, Paneer Tikka, Biryani x2 plates, 4 Naans, Raita', price: 980, originalPrice: 1320, isVeg: true, category: 'family-packs', image: BIRYANI, rating: 4.9, isBestseller: true, offer: '26% OFF', serves: 4 },
  { id: 'fp-3', name: 'Momos Party Bucket', desc: '30 Momos (veg & chicken mix), 4 dipping sauces, 2 soups', price: 480, originalPrice: 650, isVeg: false, category: 'family-packs', image: MOMOS, rating: 4.7, isBestseller: false, offer: '26% OFF', serves: 4 },
  { id: 'fp-4', name: 'Mixed Grill Platter', desc: 'Paneer Tikka, Chicken Tikka, Seekh Kebab, Garlic Naan x4', price: 1100, originalPrice: 1500, isVeg: false, category: 'family-packs', image: PANEER, rating: 4.8, isBestseller: false, offer: '27% OFF', serves: 4 },
];

export const PARTY_PACKAGES = [
  {
    id: 'pp-1',
    name: 'Birthday Party Combo',
    desc: 'Everything you need for the perfect birthday celebration',
    serves: 10,
    price: 2999,
    originalPrice: 4299,
    savings: 30,
    items: ['Starter Platter (veg & non-veg)', 'Dal Makhani', 'Butter Chicken', 'Biryani (Veg & Non-Veg)', 'Momos Bucket (30 pcs)', 'Dessert Platter', 'Beverages (10 glasses)', 'Birthday cake cutting ceremony'],
    image: "https://images.unsplash.com/photo-1768851142314-c4ebf49ad45b?crop=entropy&cs=srgb&fm=jpg&w=500&q=80",
    badge: 'MOST POPULAR',
    badgeColor: 'bg-rose-500',
  },
  {
    id: 'pp-2',
    name: 'Anniversary Romantic Combo',
    desc: 'A special romantic spread for two with courtyard ambiance',
    serves: 2,
    price: 1499,
    originalPrice: 1999,
    savings: 25,
    items: ['Mezze Starter Platter', 'Butter Chicken / Shahi Paneer (choice)', 'Aromatic Biryani for 2', 'Craft Mocktails (2 glasses)', 'Dessert Platter for 2'],
    image: "https://images.unsplash.com/photo-1768851142314-c4ebf49ad45b?crop=entropy&cs=srgb&fm=jpg&w=500&q=80",
    badge: 'ROMANTIC',
    badgeColor: 'bg-pink-500',
  },
  {
    id: 'pp-3',
    name: 'Family Gathering Pack',
    desc: 'A grand feast for the whole family — 6 hungry tummies',
    serves: 6,
    price: 1999,
    originalPrice: 2799,
    savings: 28,
    items: ['Chaat Platter (full)', 'Momos Bucket (24 pcs)', 'North Indian Thali x4', 'Biryani (full pot)', 'Beverages (6 bottles)', 'Dessert Platter'],
    image: "https://images.unsplash.com/photo-1775476793931-cb484f197760?crop=entropy&cs=srgb&fm=jpg&w=500&q=80",
    badge: 'FAMILY DEAL',
    badgeColor: 'bg-amber-500',
  },
  {
    id: 'pp-4',
    name: 'Corporate Lunch Package',
    desc: 'Professional lunch setup for team meetings & corporate events',
    serves: 20,
    price: 5999,
    originalPrice: 9200,
    savings: 35,
    items: ['Welcome Drinks (20 pcs)', 'Starter Platter (veg & non-veg)', 'Veg Main Course', 'Non-Veg Main Course', 'Rice & Assorted Breads', 'Dessert Platter'],
    image: "https://images.pexels.com/photos/14646749/pexels-photo-14646749.jpeg?auto=compress&cs=tinysrgb&w=500",
    badge: 'CORPORATE',
    badgeColor: 'bg-slate-700',
  },
  {
    id: 'pp-5',
    name: 'Kids Party Package',
    desc: 'Fun food spread the little ones will absolutely love',
    serves: 8,
    price: 1599,
    originalPrice: 1999,
    savings: 20,
    items: ['Vada Pav (16 pcs)', 'Veg Momos (24 pcs)', 'Pav Bhaji x8 servings', 'Ice Cream Sundae x8', 'Fresh Lemonade (8 glasses)'],
    image: "https://images.unsplash.com/photo-1768851142314-c4ebf49ad45b?crop=entropy&cs=srgb&fm=jpg&w=500&q=80",
    badge: 'KIDS SPECIAL',
    badgeColor: 'bg-orange-400',
  },
  {
    id: 'pp-6',
    name: 'Bulk Catering Order',
    desc: 'Custom menu for large events — we handle everything',
    serves: 50,
    price: 299,
    originalPrice: 499,
    savings: 40,
    perPerson: true,
    items: ['Custom menu planning', 'Dedicated service team', 'Multiple cuisine options', 'Setup & cleanup included', 'Décor coordination available'],
    image: "https://images.pexels.com/photos/12688995/pexels-photo-12688995.jpeg?auto=compress&cs=tinysrgb&w=500",
    badge: 'CATERING',
    badgeColor: 'bg-violet-600',
  },
];

export const HALL_OPTIONS = [
  {
    id: 'hall-small',
    name: 'Garden Nook',
    desc: 'Intimate garden setting perfect for small, personal celebrations',
    capacity: '10–25 guests',
    price: '₹5,000',
    priceNote: 'starting per event',
    image: "https://images.unsplash.com/photo-1768851142314-c4ebf49ad45b?crop=entropy&cs=srgb&fm=jpg&w=500&q=80",
    features: ['Koi pond garden view', 'AC available', 'Private setup', 'Basic sound system'],
  },
  {
    id: 'hall-medium',
    name: 'Courtyard Hall',
    desc: 'Open-air courtyard with premium decor for mid-size celebrations',
    capacity: '25–75 guests',
    price: '₹12,000',
    priceNote: 'starting per event',
    image: "https://images.unsplash.com/photo-1775476793931-cb484f197760?crop=entropy&cs=srgb&fm=jpg&w=500&q=80",
    features: ['Open courtyard setting', 'Premium lighting & decor', 'DJ setup', 'Decoration included'],
  },
  {
    id: 'hall-large',
    name: 'The Grand Yard',
    desc: 'Full venue for grand events, parties and corporate functions',
    capacity: '75–200 guests',
    price: '₹25,000',
    priceNote: 'starting per event',
    image: "https://images.pexels.com/photos/14646749/pexels-photo-14646749.jpeg?auto=compress&cs=tinysrgb&w=500",
    features: ['Full venue access', 'Stage & podium setup', 'Pro sound & lighting', 'Catering included'],
  },
];
