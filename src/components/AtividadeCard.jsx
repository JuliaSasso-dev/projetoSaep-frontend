// src/components/AtividadeCard.jsx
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
  return `${hh}:${mm} - ${dd}/${mes}/${ano}`; // regra 6.1.1: HH:MM - DD/MM/YY
}

function AtividadeCard({ atividade, logado }) {
  const [curtido, setCurtido] = useState(atividade.curtidoPeloUsuario);
  const [totalCurtidas, setTotalCurtidas] = useState(atividade.totalCurtidas);
  const [mostrarComentario, setMostrarComentario] = useState(false);
  const [textoComentario, setTextoComentario] = useState('');
  const [erroComentario, setErroComentario] = useState('');

  async function handleCurtir() {
    // regra 8: curtir exige login (o botão nem chama isso se !logado, mas
    // reforçar aqui evita chamada indevida caso o disabled falhe por algum motivo)
    if (!logado) return;

    const res = await api.post(`/likes/${atividade.id}/toggle`);
    setCurtido(res.data.curtiu);
    setTotalCurtidas(res.data.totalCurtidas);
  }

  async function handleEnviarComentario() {
    // regra 4.3: aviso se vazio
    if (!textoComentario.trim()) {
      setErroComentario('não é possível enviar um comentário vazio');
      return;
    }
    await api.post(`/comments/${atividade.id}`, { texto: textoComentario });
    setTextoComentario('');
    setErroComentario('');
    setMostrarComentario(false);
  }

  return (
    <div className="atividade-card">
      <h3 className="atividade-card__titulo">{atividade.tipo}</h3>

      <div className="atividade-card__usuario">
        <img src={`http://localhost:3000/uploads/${atividade.usuario.imagem}`} alt={atividade.usuario.nome} />
        <span>{atividade.usuario.nome}</span>
      </div>

      <div className="atividade-card__stats">
        <div><strong>{atividade.distanciaKm} km</strong><span>Distância</span></div>
        <div><strong>{atividade.duracaoHoras}</strong><span>Duração</span></div>
        <div><strong>{atividade.calorias}</strong><span>Calorias</span></div>
      </div>

      <span className="atividade-card__data">{formatarData(atividade.createdAt)}</span>

      <div className="atividade-card__interacoes">
        <button onClick={handleCurtir} disabled={!logado}>
          <CoracaoIcon className={curtido ? 'icone-curtido' : ''} />
          {totalCurtidas}
        </button>
        <button onClick={() => setMostrarComentario(!mostrarComentario)} disabled={!logado}>
          <ComentarioIcon />
          {atividade.totalComentarios}
        </button>
      </div>

      {mostrarComentario && (
        <div className="atividade-card__form-comentario">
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