import { configureStore } from '@reduxjs/toolkit'
import themeReducer from './slices/themeSlice'
import sellerReducer from './slices/sellerSlice'

export const makeStore = () => {
  return configureStore({
    reducer: {
      theme: themeReducer,
      seller: sellerReducer,
    },
  })
}
