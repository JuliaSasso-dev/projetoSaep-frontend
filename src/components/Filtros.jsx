// src/components/Filtros.jsx
function Filtros({ filtroAtivo, onFiltroChange, logado }) {
  const opcoes = ['corrida', 'caminhada', 'trilha'];

  return (
    <div className="filtros">
      {opcoes.map((tipo) => (
        <button
          key={tipo}
          className={`filtros__botao ${filtroAtivo === tipo ? 'filtros__botao--ativo' : ''}`}
          onClick={() => onFiltroChange(tipo)}
          disabled={!logado} // regra 8: só logado pode usar filtro
        >
          {tipo.charAt(0).toUpperCase() + tipo.slice(1)}
        </button>
      ))}
    </div>
  );
}

export default Filtros;