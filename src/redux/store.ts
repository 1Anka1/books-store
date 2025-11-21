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

export const store = configureStore({
  reducer: {
    [favouritesSlice.name]: favouritesReducer,
    [authSlice.name]: authReducer,
  },

  devTools: true,

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

console.log('REDUCERS:', store.getState());

export const persistor = persistStore(store);
