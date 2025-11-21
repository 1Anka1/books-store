import { createSlice } from '@reduxjs/toolkit';
import { persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';

interface Books {
  id: string;
  book_image: string;
  description: string;
  price: string;
  title: string;
}

interface FavouritesState {
  books: Books[];
}

const initialState: FavouritesState = {
  books: [],
};

export const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    addToFavourite(state, { payload }) {
      state.books.push(payload);
    },

    deleteFromFavourite(state, { payload }) {
      state.books = state.books.filter((book) => book.id !== payload);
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
