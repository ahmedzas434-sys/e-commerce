import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { User } from "@/shared/schemas/userSchema";

type AuthState = { user: User | null };

const initialState: AuthState = { user: null };

// Only the name and email. The token stays in an httpOnly cookie.
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<User>) {
      state.user = action.payload;
    },
    clearUser(state) {
      state.user = null;
    },
  },
});

export const authReducer = authSlice.reducer;
export const authActions = authSlice.actions;
