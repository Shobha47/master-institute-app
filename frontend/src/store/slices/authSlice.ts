import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
  token: string | null;
  user: any | null;
  loading: boolean;
}

const initialState: AuthState = {
  token: typeof window !== 'undefined' ? sessionStorage.getItem('token') : null,
  user: null,
  loading: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setToken(state, action: PayloadAction<string | null>) {
      state.token = action.payload;
      if (typeof window !== 'undefined') {
        if (action.payload) {
          sessionStorage.setItem('token', action.payload);
        } else {
          sessionStorage.removeItem('token');
        }
      }
    },
    setUser(state, action: PayloadAction<any | null>) {
      state.user = action.payload;
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    logout(state) {
      state.token = null;
      state.user = null;
      if (typeof window !== 'undefined') {
        sessionStorage.removeItem('token');
      }
    },
  },
});

export const { setToken, setUser, setLoading, logout } = authSlice.actions;

export default authSlice.reducer;