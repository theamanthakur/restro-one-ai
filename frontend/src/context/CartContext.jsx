import React, { createContext, useContext, useReducer, useMemo } from 'react';
import { COUPONS } from '../data/menuData';

const CartContext = createContext(null);

const initialState = { items: [], coupon: null };

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.find(i => i.id === action.payload.id);
      if (existing) {
        return { ...state, items: state.items.map(i => i.id === action.payload.id ? { ...i, qty: i.qty + 1 } : i) };
      }
      return { ...state, items: [...state.items, { ...action.payload, qty: 1 }] };
    }
    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter(i => i.id !== action.payload) };
    case 'UPDATE_QTY':
      if (action.payload.qty <= 0) {
        return { ...state, items: state.items.filter(i => i.id !== action.payload.id) };
      }
      return { ...state, items: state.items.map(i => i.id === action.payload.id ? { ...i, qty: action.payload.qty } : i) };
    case 'APPLY_COUPON':
      return { ...state, coupon: action.payload };
    case 'REMOVE_COUPON':
      return { ...state, coupon: null };
    case 'CLEAR_CART':
      return initialState;
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const computed = useMemo(() => {
    const subtotal = state.items.reduce((sum, i) => sum + i.price * i.qty, 0);
    const itemCount = state.items.reduce((sum, i) => sum + i.qty, 0);

    let couponDiscount = 0;
    if (state.coupon && COUPONS[state.coupon]) {
      const c = COUPONS[state.coupon];
      if (subtotal >= (c.minOrder || 0)) {
        if (c.type === 'flat') {
          couponDiscount = c.discount;
        } else {
          couponDiscount = Math.round(subtotal * c.discount / 100);
          if (c.maxDiscount) couponDiscount = Math.min(couponDiscount, c.maxDiscount);
        }
      }
    }

    const afterCoupon = Math.max(0, subtotal - couponDiscount);
    const deliveryCharge = subtotal === 0 ? 0 : subtotal >= 499 ? 0 : subtotal >= 200 ? 40 : 60;
    const tax = Math.round(afterCoupon * 0.05);
    const total = afterCoupon + deliveryCharge + tax;

    const originalTotal = state.items.reduce((sum, i) => sum + (i.originalPrice || i.price) * i.qty, 0);
    const totalSavings = (originalTotal - subtotal) + couponDiscount;

    return { subtotal, itemCount, couponDiscount, deliveryCharge, tax, total, totalSavings };
  }, [state.items, state.coupon]);

  const addItem = (item) => dispatch({ type: 'ADD_ITEM', payload: item });
  const removeItem = (id) => dispatch({ type: 'REMOVE_ITEM', payload: id });
  const updateQty = (id, qty) => dispatch({ type: 'UPDATE_QTY', payload: { id, qty } });
  const applyCoupon = (code) => {
    const key = code.toUpperCase();
    if (COUPONS[key]) {
      dispatch({ type: 'APPLY_COUPON', payload: key });
      return { success: true, coupon: COUPONS[key] };
    }
    return { success: false };
  };
  const removeCoupon = () => dispatch({ type: 'REMOVE_COUPON' });
  const clearCart = () => dispatch({ type: 'CLEAR_CART' });

  return (
    <CartContext.Provider value={{ ...state, ...computed, addItem, removeItem, updateQty, applyCoupon, removeCoupon, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};
