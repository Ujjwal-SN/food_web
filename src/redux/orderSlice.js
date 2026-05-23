import { createSlice } from "@reduxjs/toolkit";

const orderSlice = createSlice({
  name: "orders",
  initialState: [],
  reducers: {
    AddOrder: (state, action) => {
      state.push(action.payload);
    },
    ClearOrders: (state) => {
      return [];
    },
    RemoveOrder: (state, action) => {
      return state.filter((order) => order.id !== action.payload);
    },
  },
});

export const { AddOrder, ClearOrders, RemoveOrder } = orderSlice.actions;
export default orderSlice.reducer;
