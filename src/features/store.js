import { configureStore } from "@reduxjs/toolkit";
import { apiProducts } from "./products/apiProducts";

const store = configureStore({
  reducer: {
    [apiProducts.reducerPath]: apiProducts.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiProducts.middleware),
});

export default store;