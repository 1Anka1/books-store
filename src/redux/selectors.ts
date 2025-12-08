export const getFavourites = (state) => state.favourites;
export const getBookInBasket = (state) => state.basket.booksBasket;
export const selectEmail = (state) => state.auth.email;
export const selectName = (state) => state.auth.name;
export const selectToken = (state) => state.auth.token;
export const selectIsRefreshing = (state) => state.auth.isRefreshing;
export const selectIsLogged = (state) => state.auth.isLogged;
