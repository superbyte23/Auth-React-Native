import api from './api';
import { getItemAsync, setItemAsync, deleteItemAsync } from 'expo-secure-store';
const AuthService = {
  async register(name, email, password) {
    const { data } = await api.post('/auth/register', { name, email, password });
    await _storeTokens(data.data.tokens);
    return data.data.user;
  },

  async login(email, password) {
    const { data } = await api.post('/auth/login', { email, password });
    await _storeTokens(data.data.tokens);
    return data.data.user;
  },

  async logout() {
    const refreshToken = await getItemAsync('refreshToken');
    try { await api.post('/auth/logout', { refreshToken }); } catch (_) {}
    await _clearTokens();
  },

  async getMe() {
    const { data } = await api.get('/auth/me');
    return data.data.user;
  },

  async updateProfile(name) {
    const { data } = await api.patch('/users/profile', { name });
    return data.data.user;
  },

  async changePassword(currentPassword, newPassword) {
    const { data } = await api.patch('/users/change-password', { currentPassword, newPassword });
    return data;
  },

  async hasTokens() {
    const token = await getItemAsync('accessToken');
    return !!token;
  },
};

async function _storeTokens({ accessToken, refreshToken }) {
  await setItemAsync('accessToken', accessToken);
  await setItemAsync('refreshToken', refreshToken);
}

async function _clearTokens() {
  await deleteItemAsync('accessToken');
  await deleteItemAsync('refreshToken');
}

export default AuthService;
