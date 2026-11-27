import { configureStore } from '@reduxjs/toolkit';
import compilerReducer from './compilerSlice';

export const store = configureStore({
  reducer: {
    compiler: compilerReducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
