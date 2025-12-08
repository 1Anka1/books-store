import { createSlice } from '@reduxjs/toolkit';
import { SavedBooks } from '../../models/Books';
import storage from 'redux-persist/lib/storage';
import persistReducer from 'redux-persist/es/persistReducer';

interface BasketState {
  booksBasket: SavedBooks[];
}

const initialState: BasketState = {
  booksBasket: [],
};

export const basketSlice = createSlice({
  name: 'basket',
  initialState,
  reducers: {
    addToBasket(state, { payload }) {
      const { id, count } = payload;
      const existingBook = state.booksBasket.find((b) => b.id === id);

      if (existingBook) {
        existingBook.count = count;
      } else {
        state.booksBasket.push(payload);
      }
    },

    deleteFromBasket(state, { payload }) {
      state.booksBasket = state.booksBasket.filter(
        (book) => book.id !== payload
      );
    },
  },
});

const persistConfig = {
  key: 'basket',
  storage,
  whitelist: ['booksBasket'],
};

export const basketReducer = persistReducer(persistConfig, basketSlice.reducer);
export const { addToBasket, deleteFromBasket, bookCount } = basketSlice.actions;
