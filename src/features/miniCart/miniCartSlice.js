import { createSlice } from '@reduxjs/toolkit';

const miniCartSlice = createSlice({
  name: 'miniCart',
  initialState: {
    isMiniCartOpen: false
  },
  reducers: {
    openMiniCart: (state) => {
      state.isMiniCartOpen = true;
    },
    toggleMiniCart: (state) => {
      state.isMiniCartOpen = !state.isMiniCartOpen;
    },
    closeMiniCart: (state) => {
      state.isMiniCartOpen = false;
    }
  }
});

export const { openMiniCart, toggleMiniCart, closeMiniCart } = miniCartSlice.actions;
export default miniCartSlice.reducer;