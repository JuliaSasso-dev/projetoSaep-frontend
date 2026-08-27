// src/components/Paginacao.jsx
function Paginacao({ paginaAtual, totalPaginas, onMudarPagina }) {
  const paginas = Array.from({ length: totalPaginas }, (_, i) => i + 1);

  return (
    <div className="paginacao">
      <button onClick={() => onMudarPagina(paginaAtual - 1)} disabled={paginaAtual === 1}>
        Anterior
      </button>

      {paginas.map((numero) => (
        <button
          key={numero}
          className={numero === paginaAtual ? 'paginacao__ativa' : ''}
          onClick={() => onMudarPagina(numero)}
        >
          {numero}
        </button>
      ))}

      <button onClick={() => onMudarPagina(paginaAtual + 1)} disabled={paginaAtual === totalPaginas}>
        Próximo
      </button>
    </div>
  );
}

export default Paginacao;