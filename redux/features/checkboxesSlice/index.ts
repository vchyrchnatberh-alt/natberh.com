import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { Checkboxes } from "components/Checkboxes/Checkboxes";

export interface CheckboxesState {
  value: Checkboxes[];
}

const initialState: CheckboxesState = {
  value: [
    {
      name: "WebSite",
      isChecked: false,
    },
    {
      name: "App",
      isChecked: false,
    },
    {
      name: "Landing Page",
      isChecked: false,
    },
    {
      name: "E-commerce",
      isChecked: false,
    },
    {
      name: "Other",
      isChecked: false,
    },
  ],
};

export const checkSlice = createSlice({
  name: "check",
  initialState,
  reducers: {
    setIsChecked(state, action: PayloadAction<string>) {
      state.value.map((c) => {
        if (c.name === action.payload) c.isChecked = !c.isChecked;
        else c.isChecked = false;
      });
    },
    resetCheckboxState(state) {
      state.value.forEach((c) => {
        c.isChecked = false;
      });
    },
  },
});

export const { setIsChecked, resetCheckboxState } = checkSlice.actions;

export default checkSlice.reducer;
