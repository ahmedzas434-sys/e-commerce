import { configureStore } from "@reduxjs/toolkit";
import type { User } from "@/shared/schemas/userSchema";
import { authReducer } from "./slices/authSlice";
import { uiReducer } from "./slices/uiSlice";

// A function, so that visitors never share one store on the server. It starts
// with the user from the cookie, or null.
export const makeStore = (user: User | null) =>
  configureStore({
    reducer: {
      auth: authReducer,
      ui: uiReducer,
    },
    preloadedState: { auth: { user } },
  });

type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
