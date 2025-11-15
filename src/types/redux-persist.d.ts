declare module 'redux-persist/lib/storage' {
  import { WebStorage } from 'redux-persist/es/types';
  const storage: WebStorage;
  export default storage;
}

declare module 'redux-persist/es/persistReducer' {
  import { PersistReducer } from 'redux-persist';
  export default PersistReducer;
}
