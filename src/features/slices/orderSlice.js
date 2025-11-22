import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  value: [],
};

export const orderSlice = createSlice({
  name: "order",
  initialState,
  reducers: {},
});

export const {} = orderSlice.actions;

export default orderSlice.reducer;
