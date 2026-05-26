import { RootState } from "redux/store/store";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type AuthState = {
  user: { email: string } | null;
  token: string | null;
  isLogged: boolean;
};

const initialState = {
  user: null,
  token: null,
  isLogged: false,
} as AuthState;

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (
      state,
      { payload: { user, token, isLogged } }: PayloadAction<AuthState>
    ) => {
      state.user = user;
      state.token = token;
      state.isLogged = isLogged;
    },
    unSetCredentials: (state) => {
      state.user = null;
      state.token = null;
      state.isLogged = false;
    },
  },
});

export const { setCredentials, unSetCredentials } = authSlice.actions;

export const selectCredentials = (state: RootState) => state.auth;
