import { configureStore } from "@reduxjs/toolkit";
import { ApiConnect } from "./ApiConnect";

const store = configureStore({
  reducer: {
    [ApiConnect.reducerPath]: ApiConnect.reducer,
    productsCart: require("./products/productsCartSlice").default,
    miniCart: require("./miniCart/miniCartSlice").default,
    search: require("./search/searchSlice").default,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(ApiConnect.middleware),
});

export default store;