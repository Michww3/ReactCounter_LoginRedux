import { configureStore } from "@reduxjs/toolkit";
import loginReducer from "./loginRedux/slice";

export const store = configureStore({
  reducer: {
    login: loginReducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;