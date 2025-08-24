import { createSlice } from '@reduxjs/toolkit';

// Convert user object to a string for safe storage
const serializeUser = (user) => JSON.stringify(user);

// Convert string back to user object
export const deserializeUser = (data) => JSON.parse(data);

// Slice to manage authentication state
const authSlice = createSlice({
  name: 'auth',
  initialState: {
    currentUser: null,
  },
  reducers: {
    setCurrentUser: (state, action) => {
      state.currentUser = serializeUser(action.payload);
    },
  },
});

// Reducer export
export const authReducer = authSlice.reducer;

// Action creator export
export const { setCurrentUser } = authSlice.actions;

// Selector to access auth state — updated to match the key in the store
export const authSelector = (state) => state.auth;
