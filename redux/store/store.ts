import { checkSlice } from 'redux/features/checkboxesSlice';
import { configureStore } from '@reduxjs/toolkit'
import { api } from 'redux/api';
import { middleware } from './middleware';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import { authSlice } from 'redux/features/authSlice';
import { contactsApi } from 'redux/api/contactApi';

const authPersistConfig = {
  key: 'auth',
  storage,
};

const persistedAuthReducer = persistReducer(
  authPersistConfig,
  authSlice.reducer, 
);

export const store = configureStore({
  reducer: {
    check: checkSlice.reducer,
    auth: persistedAuthReducer,
    [api.reducerPath]: api.reducer,
    [contactsApi.reducerPath]: contactsApi.reducer,
  },
  middleware,
})

export const persistor = persistStore(store);
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch