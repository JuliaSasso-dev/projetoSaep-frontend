import { useState } from 'react';
import { useAtividades } from '../hooks/useAtividades';
import Filtros from './Filtros';
import AtividadeCard from './AtividadeCard';
import Paginacao from './Paginacao';

function Feed({ logado, onRequireLogin }) {
  const [filtro, setFiltro] = useState(null);
  const [pagina, setPagina] = useState(1);
  const { atividades, totalPaginas, carregando } = useAtividades(filtro, pagina);

  
  function handleFiltroChange(tipo) {
    if (!logado) {
      onRequireLogin();
      return;
    }
    setFiltro(tipo);
    setPagina(1);
  }


  function handleMudarPagina(novaPagina) {
    if (!logado) {
      onRequireLogin();
      return;
    }
    setPagina(novaPagina);
  }

  return (
    <main className="feed">
      <Filtros filtroAtivo={filtro} onFiltroChange={handleFiltroChange} logado={logado} />

      {carregando ? (
        <p>Carregando...</p>
      ) : (
        atividades.map((atividade) => (
          <AtividadeCard
            key={atividade.id}
            atividade={atividade}
            logado={logado}
            onRequireLogin={onRequireLogin}
          />
        ))
      )}

      <Paginacao paginaAtual={pagina} totalPaginas={totalPaginas} onMudarPagina={handleMudarPagina} 
      logado={logado} />
    </main>
  );
}

export default Feed;