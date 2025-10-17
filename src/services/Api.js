import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercepteur pour ajouter le token dans les headers
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Fonction de connexion
export const loginUser = async (email, password) => {
  try {
    const response = await api.post('/user/login', { email, password });
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

// Fonction pour récupérer le profil utilisateur
export const getUserProfile = async () => {
  try {
    const response = await api.get('/user/profile');
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

// Fonction pour mettre à jour le nom d'utilisateur
export const updateUserProfile = async (userName) => {
  try {
    const response = await api.put('/user/profile', { userName });
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

export default api;