import { configureStore } from '@reduxjs/toolkit';
import { favouritesReducer } from './books/favouritesSlice';

export const store = configureStore({
  reducer: {
    favourites: favouritesReducer,
  },
});
