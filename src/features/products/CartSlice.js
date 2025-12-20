import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const initialState = {
  cartItems: [],
  totalQuantity: 0,
  totalAmount: 0,
}

const CartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action) {
      const newItem = action.payload;
      const existingItem = state.cartItems.find((item) => item.id === newItem.id);

      if (!existingItem) {
        state.cartItems.push({
          id: newItem.id,
          title: newItem.title,
          description: newItem.description,
          price: newItem.price,
          images: newItem.images || newItem.image,
          quantity: 1,
          totalPrice: newItem.price,
        });
        toast.info("Added a product to cart!", {
          position: 'bottom-left'
        });
      } else {
        existingItem.quantity++;
        existingItem.totalPrice = existingItem.price * existingItem.quantity;
        toast.info("Increased product quantity!", {
          position: 'bottom-left'
        });
      }
      state.totalQuantity++;
      state.totalAmount += newItem.price;

      localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
    },
    
    removeFromCart(state, action) {
      const id = action.payload;
      const existingItem = state.cartItems.find((item) => item.id === id);

      if (existingItem) {
        state.totalQuantity--;
        state.totalAmount -= existingItem.price;

        if (existingItem.quantity === 1) {
          state.cartItems = state.cartItems.filter(item => item.id !== id);
          toast.info("Product removed from cart!", {
            position: 'bottom-left'
          });
        } else {
          existingItem.quantity--;
          existingItem.totalPrice = existingItem.price * existingItem.quantity;
          toast.info("Decreased product quantity!", {
            position: 'bottom-left'
          });
        }

        localStorage.setItem("cartItems", JSON.stringify(state.cartItems))
      }
    },

    removeItemCompletely(state, action) {
      const id = action.payload;
      const existingItemIndex = state.cartItems.findIndex((item) => item.id === id);

      if (existingItemIndex !== -1) {
        const existingItem = state.cartItems[existingItemIndex];
        
        state.totalQuantity -= existingItem.quantity;
        state.totalAmount -= existingItem.totalPrice;
        state.cartItems.splice(existingItemIndex, 1);
        
        toast.info("Product removed from cart!", {
          position: 'bottom-left'
        });

        localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
      }
    },

    clearCart(state) {
      state.cartItems = [];
      state.totalQuantity = 0;
      state.totalAmount = 0;
      localStorage.removeItem("cartItems");
      toast.info("Cart cleared!", {
        position: 'bottom-left'
      });
    },
    
    loadCartFromStorage(state) {
      if (typeof window !== 'undefined') {
        const saved = localStorage.getItem("cartItems");
        if (saved) {
          const cartItems = JSON.parse(saved);
          state.cartItems = cartItems;
          state.totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);
          state.totalAmount = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        }
      }
    }
  },
})
export const { addToCart, removeFromCart, removeItemCompletely, clearCart, loadCartFromStorage} = CartSlice.actions;

export default CartSlice.reducer;