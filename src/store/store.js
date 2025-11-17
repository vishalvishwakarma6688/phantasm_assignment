import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";

import { productApi } from "../features/api/productApi";
import { userApi } from "../features/api/userApi";

const store = configureStore({
  reducer: {
    auth: authReducer,

    [productApi.reducerPath]: productApi.reducer,
    [userApi.reducerPath]: userApi.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      productApi.middleware,
      userApi.middleware
    ),
});

export default store;
