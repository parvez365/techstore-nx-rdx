// uiSlice.js
import { createSlice } from '@reduxjs/toolkit';

const miniCartSlice = createSlice({
  name: 'miniCart',
  initialState: {
    isMiniCartOpen: false
  },
  reducers: {
    toggleMiniCart: (state) => {
      state.isMiniCartOpen = !state.isMiniCartOpen;
    },
    openMiniCart: (state) => {
      state.isMiniCartOpen = true;
    },
    closeMiniCart: (state) => {
      state.isMiniCartOpen = false;
    }
  }
});

export const { toggleMiniCart, openMiniCart, closeMiniCart } = miniCartSlice.actions;
export default miniCartSlice.reducer;