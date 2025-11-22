import { configureStore } from "@reduxjs/toolkit";

export const store = configureStore({
  reducer: {
    product: require("./slices/productSlice").default,
    cart: require("./slices/cartSlice").default,
    user: require("./slices/userSlice").default,
    order: require("./slices/orderSlice").default,
  },
})