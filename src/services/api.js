// src/services/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000', // ajuste pra porta real do seu .env
});

// Anexa o token JWT automaticamente em toda requisição, se existir.
// Isso resolve a regra 8: rotas que exigem login (curtir, comentar,
// filtrar, paginar) precisam mandar o token; essa configuração
// centralizada evita repetir esse código em cada chamada.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;