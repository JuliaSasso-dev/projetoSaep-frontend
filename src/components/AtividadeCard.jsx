import { useState } from 'react';
import api from '../services/api';
import CoracaoIcon from '../assets/coracao.svg?react';
import ComentarioIcon from '../assets/comentario.svg?react';

function formatarData(dataISO) {
  const data = new Date(dataISO);
  const hh = String(data.getHours()).padStart(2, '0');
  const mm = String(data.getMinutes()).padStart(2, '0');
  const dd = String(data.getDate()).padStart(2, '0');
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const ano = String(data.getFullYear()).slice(-2);
  return `${hh}:${mm} - ${dd}/${mes}/${ano}`;
}

function AtividadeCard({ atividade, logado, onRequireLogin }) {
  const [curtido, setCurtido] = useState(atividade.curtidoPeloUsuario);
  const [totalCurtidas, setTotalCurtidas] = useState(atividade.totalCurtidas);
  const [mostrarComentario, setMostrarComentario] = useState(false);
  const [textoComentario, setTextoComentario] = useState('');
  const [erroComentario, setErroComentario] = useState('');

  async function handleCurtir() {
    if (!logado) return onRequireLogin();
    const res = await api.post(`/likes/${atividade.id}/toggle`);
    setCurtido(res.data.curtiu);
    setTotalCurtidas(res.data.totalCurtidas);
  }

  function handleClicarComentario() {
    if (!logado) return onRequireLogin();
    setMostrarComentario(!mostrarComentario);
  }

  async function handleEnviarComentario() {
    const texto = textoComentario.trim();
    if (!texto) return setErroComentario('não é possível enviar um comentário vazio');
    if (texto.length <= 2) return setErroComentario('o comentário deve ter mais de 2 caracteres');

    await api.post(`/comments/${atividade.id}`, { texto });
    setTextoComentario('');
    setErroComentario('');
    setMostrarComentario(false);
  }

  return (
    <div className="atividade-row">
      <div className="atividade-row__principal">
        <div className="atividade-row__tipo">
          <span className="atividade-row__badge">{atividade.tipo}</span>
          <h3>{atividade.tipo}</h3>
        </div>

        <div className="atividade-row__usuario">
          <img src={`http://localhost:3000/uploads/${atividade.usuario.imagem}`} alt={atividade.usuario.nome} />
          <span>{atividade.usuario.nome}</span>
        </div>

        <div className="atividade-row__stat">
          <strong>{atividade.distanciaKm} km</strong>
          <span>Distância</span>
        </div>
        <div className="atividade-row__stat">
          <strong>{atividade.duracaoHoras}</strong>
          <span>Duração</span>
        </div>
        <div className="atividade-row__stat">
          <strong>{atividade.calorias}</strong>
          <span>Calorias</span>
        </div>

        <div className="atividade-row__lado-direito">
          <span className="atividade-row__data">{formatarData(atividade.createdAt)}</span>
          <div className="atividade-row__interacoes">
            <button onClick={handleCurtir}>
              <CoracaoIcon className={curtido ? 'icone-curtido' : ''} />
              {totalCurtidas}
            </button>
            <button onClick={handleClicarComentario}>
              <ComentarioIcon />
              {atividade.totalComentarios}
            </button>
          </div>
        </div>
      </div>

      {mostrarComentario && (
        <div className="atividade-row__form-comentario">
          <input
            type="text"
            placeholder="Escrever um comentário..."
            value={textoComentario}
            onChange={(e) => setTextoComentario(e.target.value)}
          />
          <button onClick={handleEnviarComentario}>Enviar</button>
          {erroComentario && <p className="erro">{erroComentario}</p>}
        </div>
      )}
    </div>
  );
}

export default AtividadeCard;