// src/components/Perfil/Perfil.jsx
import InstagramIcon from '../assets/instagram.svg?react';
import TiktokIcon from '../assets/tiktok.svg?react';

function Perfil({ dados, logado, onLogout }) {
  return (
    <aside className="perfil">
      <img
        src={`http://localhost:3000/uploads/${dados.imagem}`}
        alt={dados.nome}
        className="perfil__imagem"
      />
      <h2 className="perfil__nome">{dados.nome}</h2>

      <div className="perfil__stats">
        <div>
          <strong>{dados.total_atividades}</strong>
          <span>Qtd. Atividades</span>
        </div>
        <div>
          <strong>{dados.total_calorias}</strong>
          <span>Qtd. Calorias</span>
        </div>
      </div>

      {/* regra 3 (seção 1.1) / 1.3 (seção 1.3): botão "Atividade" só
          habilitado quando o usuário está logado */}
      <button className="perfil__botao-atividade" disabled={!logado}>
        Atividade
      </button>

      {logado && (
        <button className="perfil__logout" onClick={onLogout}>
          Logout
        </button>
      )}

      {/* regra 4 / 4.1 / 4.2: rodapé fixo na parte inferior, fundo #333333,
          fonte #FFFFFF, nome + ícones + copyright */}
      <footer className="perfil__rodape">
        <p>SAEPSaúde</p>
        <div className="perfil__redes">
          <InstagramIcon />
          <TiktokIcon />
        </div>
        <p className="perfil__copyright">Copyright-2024</p>
      </footer>
    </aside>
  );
}

export default Perfil;