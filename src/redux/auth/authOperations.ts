import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

axios.defaults.baseURL = 'https://books-backend-adyd.onrender.com';

function setAuthHeader(token: string) {
  axios.defaults.headers.common.Authorization = `Bearer ${token}`;
}

function clearAuthHeader() {
  axios.defaults.headers.common.Authorization = ``;
}

export const registration = createAsyncThunk(
  'api/auth/register',
  async (credentials, thunkApi) => {
    try {
      const { data } = await axios.post('api/auth/register', credentials);
      setAuthHeader(data.token);
      console.log(data);

      return data;
    } catch (error) {
      return thunkApi.rejectWithValue(error.message);
    }
  }
);

export const login = createAsyncThunk(
  'api/auth/login',
  async (credentials, thunkApi) => {
    try {
      const { data } = await axios.post('api/auth/login', credentials);
      setAuthHeader(data.token);
      return data;
    } catch (error) {
      return thunkApi.rejectWithValue(error.message);
    }
  }
);

export const logout = createAsyncThunk(
  'api/auth/logout',
  async (credentials, thunkApi) => {
    try {
      const { data } = await axios.post('api/auth/logout', credentials);
      clearAuthHeader();
      return data;
    } catch (error) {
      return thunkApi.rejectWithValue(error.message);
    }
  }
);
