import { configureStore } from "@reduxjs/toolkit";
import { ApiProducts } from "./products/apiProducts";

const store = configureStore({
  reducer: {
    [ApiProducts.reducerPath]: ApiProducts.reducer,
    cart: require("./products/CartSlice").default,
    miniCart: require("./miniCartSlice").default,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(ApiProducts.middleware),
});

export default store;