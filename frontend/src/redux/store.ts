import { configureStore } from "@reduxjs/toolkit";
import { authAPI } from "./features/auth/authApi";
import AuthReducer from "./features/auth/authSlice";
import { employeeApi } from "./features/employe/employeApi";

export const store = configureStore({
  reducer: {
    [authAPI.reducerPath]: authAPI.reducer,
    [employeeApi.reducerPath]: employeeApi.reducer,
    auth: AuthReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(authAPI.middleware)
      .concat(employeeApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
