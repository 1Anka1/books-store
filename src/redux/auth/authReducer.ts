import { createSlice } from '@reduxjs/toolkit';
import { login, logout, registration } from './authOperations';
import { persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';

interface User {
  email: string | null;
  name: string | null;
  token: string | null;
  isRefreshing: boolean;
  isLogged: boolean;
}

const initialState: User = {
  email: null,
  name: null,
  token: null,
  isRefreshing: false,
  isLogged: false,
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  extraReducers: (builder) =>
    builder
      .addCase(registration.pending, (state) => state)
      .addCase(registration.rejected, (state) => state)
      .addCase(registration.fulfilled, (state, { payload }) => {
        state.email = payload.email;
        state.name = payload.name;
        state.token = payload.token;
        state.isLogged = true;
        state.isRefreshing = false;
      })
      .addCase(login.pending, (state) => state)
      .addCase(login.rejected, (state) => state)
      .addCase(login.fulfilled, (state, { payload }) => {
        state.email = payload.email;
        state.name = payload.name;
        state.token = payload.token;
        state.isLogged = true;
        state.isRefreshing = false;
      }),
});

const persistConfig = {
  key: 'favourites',
  storage,
  whitelist: ['books'],
};

export const authReducer = persistReducer(persistConfig, authSlice.reducer);
