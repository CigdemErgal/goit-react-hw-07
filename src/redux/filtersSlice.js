//createSlice import edecegiz
import { createSlice } from "@reduxjs/toolkit";

//initialState ve filterSlice olusturuyoruz
const initialState = {
  name: "",
};

const filtersSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    changeFilter: (state, action) => {
      state.name = action.payload;
    },
  },
});
//action ve selector export ediyoruz
export const { changeFilter } = filtersSlice.actions;
export const selectNameFilter = (state) => state.filters.name;
export const filtersReducer = filtersSlice.reducer;

