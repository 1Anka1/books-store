import { configureStore } from '@reduxjs/toolkit';
import { favouritesReducer, favouritesSlice } from './books/favouritesSlice';
import {
  persistStore,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import { authReducer, authSlice } from './auth/authReducer';
import { basketReducer, basketSlice } from './books/basketSlice';

export const store = configureStore({
  reducer: {
    [favouritesSlice.name]: favouritesReducer,
    [authSlice.name]: authReducer,
    [basketSlice.name]: basketReducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);
