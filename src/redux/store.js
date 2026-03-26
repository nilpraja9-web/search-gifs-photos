
import { configureStore } from '@reduxjs/toolkit'
import searchReducer from './features/searchSlice'
import likedReducer from './features/likedSlice.js'
export const store = configureStore({
  reducer: {
  
    search:searchReducer,
     liked: likedReducer,
  }
})