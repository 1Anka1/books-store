import { createSlice } from '@reduxjs/toolkit';
import persistReducer from 'redux-persist/es/persistReducer';
import storage from 'redux-persist/lib/storage';

export const favouritesSlice = createSlice({
  name: 'favourites',
  initialState: { books: [] },
  reducers: {
    addToFavourite(state, { payload }) {
      state.books = [...state.books, payload];
    },

    deleteFromFavourite(state, { payload }) {
      state.books = state.books.filter((book) => book !== payload);
    },
  },
});

const persistConfig = {
  key: 'favourites',
  storage,
  whitelist: ['books'],
};

export const favouritesReducer = persistReducer(
  persistConfig,
  favouritesSlice.reducer
);
export const { addToFavourite, deleteFromFavourite } = favouritesSlice.actions;
