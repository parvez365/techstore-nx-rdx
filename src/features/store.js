import { configureStore } from "@reduxjs/toolkit";
import { ApiProducts } from "./products/apiProducts";

const store = configureStore({
  reducer: {
    [ApiProducts.reducerPath]: ApiProducts.reducer,
    cart: require("./products/CartSlice").default,
    miniCart: require("./miniCart/miniCartSlice").default,
    search: require("./search/searchSlice").default,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(ApiProducts.middleware),
});

export default store;