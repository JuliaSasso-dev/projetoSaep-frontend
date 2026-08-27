import { useState } from 'react';
import { useAtividades } from '../hooks/useAtividades';
import Filtros from './Filtros';
import AtividadeCard from './AtividadeCard';
import Paginacao from './Paginacao';

function Feed({ logado }) {
  const [filtro, setFiltro] = useState(null);
  const [pagina, setPagina] = useState(1);
  const { atividades, totalPaginas, carregando } = useAtividades(filtro, pagina);

  function handleFiltroChange(tipo) {
    setFiltro(tipo);
    setPagina(1); 
  }

  return (
    <main className="feed">
      <Filtros filtroAtivo={filtro} onFiltroChange={handleFiltroChange} logado={logado} />

      {carregando ? (
        <p>Carregando...</p>
      ) : (
        atividades.map((atividade) => (
          <AtividadeCard key={atividade.id} atividade={atividade} logado={logado} />
        ))
      )}

      <Paginacao paginaAtual={pagina} totalPaginas={totalPaginas} onMudarPagina={setPagina} />
    </main>
  );
}

export default Feed;