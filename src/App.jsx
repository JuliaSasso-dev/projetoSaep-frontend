import { useState, useEffect } from 'react';
import { useAuth } from './hooks/useAuth';
import api from './services/api';
import Perfil from './components/Perfil';
import Feed from './components/Feed';

function App() {
  const { usuario, carregando, login, logout } = useAuth();
  const [empresa, setEmpresa] = useState(null);

  useEffect(() => {
    api.get('/empresa').then((res) => setEmpresa(res.data));
  }, []);

  if (carregando) return <p>Carregando...</p>;

  const dadosPerfil = usuario
    ? { nome: usuario.nome, imagem: usuario.imagem, total_atividades: usuario.total_atividades, total_calorias: usuario.total_calorias }
    : empresa;

  return (
    <div className="app-container">
      {dadosPerfil && (
        <Perfil dados={dadosPerfil} logado={!!usuario} onLogout={logout} />
      )}
      <Feed logado={!!usuario} />
    </div>
  );
}

export default App;