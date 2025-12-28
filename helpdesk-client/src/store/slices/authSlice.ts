import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';

// Create a clean axios instance for login (without interceptors)
const authAxios = axios.create({
  baseURL: 'http://localhost:4000',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Types
interface User {
  id: number;
  name: string;
  email: string;
  role: 'customer' | 'agent' | 'admin';
  created_at: string;
}

interface AuthState {
  token: string | null;
  user: User | null;
  isLoading: boolean;
  error: string | null;
}

// Helper function to get user from token
const getUserFromToken = (token: string | null): User | null => {
  if (!token) return null;
  try {
    const decoded = jwtDecode(token) as User;
    return decoded;
  } catch (error) {
    // Token invalid or expired
    localStorage.removeItem('token');
    return null;
  }
};

// Initial state
const storedToken = localStorage.getItem('token');
const initialState: AuthState = {
  token: storedToken,
  user: getUserFromToken(storedToken),
  isLoading: false,
  error: null,
};

// Async action for login
export const login = createAsyncThunk(
  'auth/login',
  async ({ email, password }: { email: string; password: string }, { rejectWithValue }) => {
    try {
      // Clear any existing token before login
      localStorage.removeItem('token');
      
      // Use authAxios (no interceptors) to avoid sending old token
      const response = await authAxios.post('/auth/login', {
        email,
        password,
      });
      const { token } = response.data;
      
      // Save token to localStorage
      localStorage.setItem('token', token);
      
      // Decode token to get user info
      const decoded: any = jwtDecode(token);
      return { token, user: decoded };
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Login failed');
    }
  }
);

// Slice
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.token = null;
      state.user = null;
      localStorage.removeItem('token');
    },
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Login pending
      .addCase(login.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        // Clear old token and user
        state.token = null;
        state.user = null;
      })
      // Login success
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.token = action.payload.token;
        state.user = action.payload.user;
      })
      // Login failed
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { logout, setUser } = authSlice.actions;
export default authSlice.reducer;