import InstagramIcon from '../assets/instagram.svg?react';
import TiktokIcon from '../assets/tiktok.svg?react';

function Perfil({ dados, logado, onLogout, onLoginClick }) {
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

      {

      }
      <button className="perfil__botao-atividade" disabled={!logado}>
        Atividade
      </button>

      {logado ? (
        <button className="perfil__logout" onClick={onLogout}>
          Logout
        </button>
      ) : (
        <button className="perfil__botao-login" onClick={onLoginClick}>
          Login
        </button>
      )}

      {

      }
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