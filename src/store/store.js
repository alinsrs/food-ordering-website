import { configureStore } from '@reduxjs/toolkit';
import themeReducer from './slices/themeSlice';
import sellerReducer from './slices/sellerSlice';
import authReducer from './slices/authSlice';

// This is the singleton instance for non-React files
export const store = configureStore({
  reducer: {
    theme: themeReducer,
    seller: sellerReducer,
    auth: authReducer,
  },
});

// This is for your Layout/Provider (to support server-side rendering logic)
export const makeStore = () => store;
