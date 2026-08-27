// src/hooks/useAuth.js
import { useState, useEffect } from 'react';
import api from '../services/api';

export function useAuth() {
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);

  // Ao carregar a página, verifica se já existe um token salvo
  // (evita deslogar o usuário toda vez que ele dá F5)
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      api.get('/me')
        .then((res) => setUsuario(res.data))
        .catch(() => localStorage.removeItem('token')) // token expirado/inválido
        .finally(() => setCarregando(false));
    } else {
      setCarregando(false);
    }
  }, []);

  async function login(email, senha) {
    const res = await api.post('/auth/login', { email, senha });
    localStorage.setItem('token', res.data.token);
    setUsuario(res.data.usuario);
  }

  function logout() {
    localStorage.removeItem('token');
    setUsuario(null);
  }

  return { usuario, carregando, login, logout };
}