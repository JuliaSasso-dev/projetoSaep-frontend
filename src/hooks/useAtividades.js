import { useState, useEffect } from 'react';
import api from '../services/api';

export function useAtividades(filtro, pagina) {
  const [dados, setDados] = useState({ atividades: [], totalPaginas: 1 });
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    setCarregando(true);
    api
      .get('/activities', { params: { tipo: filtro, pagina } })
      .then((res) => setDados(res.data))
      .finally(() => setCarregando(false));
  }, [filtro, pagina]); 

  return { ...dados, carregando };
}