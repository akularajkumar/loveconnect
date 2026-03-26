import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_BASE_URL = 'http://192.168.98.237:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('userToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  register: (username, email, password) =>
    api.post('/auth/register', { username, email, password }),
  login: (email, password) =>
    api.post('/auth/login', { email, password }),
};

export const userService = {
  updateFCMToken: (fcmToken) =>
    api.post('/users/fcm-token', { fcmToken }),
  connectPartner: (partnerEmail) =>
    api.post('/users/connect-partner', { partnerEmail }),
  generatePairingCode: () =>
    api.post('/users/generate-pairing-code'),
  connectPairingCode: (pairingCode) =>
    api.post('/users/connect-pairing-code', { pairingCode }),
  getPartner: () =>
    api.get('/users/partner'),
  getProfile: () =>
    api.get('/users/profile'),
};

export const heartService = {
  sendHeart: (message) =>
    api.post('/hearts/send', { message }),
  getReceivedHearts: () =>
    api.get('/hearts/received'),
  getSentHearts: () =>
    api.get('/hearts/sent'),
  markHeartAsRead: (heartId) =>
    api.patch(`/hearts/${heartId}/read`),
};

export default api;
