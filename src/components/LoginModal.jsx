import { useState } from 'react';
import XIcon from '../assets/x.svg?react';

function LoginModal({ onLogin, onFechar }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erroEmail, setErroEmail] = useState('');
  const [erroSenha, setErroSenha] = useState('');
  const [enviando, setEnviando] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setErroEmail('');
    setErroSenha('');

    
    if (!email || !senha) {
      if (!email) setErroEmail('email ou senha obrigatório');
      if (!senha) setErroSenha('email ou senha obrigatório');
      return;
    }

    setEnviando(true);
    try {
      await onLogin(email, senha);
      onFechar();
    } catch (erro) {
     
      const mensagem = erro.response?.data?.erro || 'email ou senha incorreta';
      setErroEmail(mensagem);
      setErroSenha(mensagem);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="login-modal__overlay" onClick={onFechar}>
      <div className="login-modal" onClick={(e) => e.stopPropagation()}>
        <div className="login-modal__cabecalho">
          <h2>Login</h2>
          <button className="login-modal__fechar" onClick={onFechar} aria-label="Fechar">
            <XIcon />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <label htmlFor="login-email">Email</label>
          <input
            id="login-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={erroEmail ? 'campo-erro' : ''}
          />
          {erroEmail && <p className="erro">{erroEmail}</p>}

          <label htmlFor="login-senha">Senha</label>
          <input
            id="login-senha"
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            className={erroSenha ? 'campo-erro' : ''}
          />
          {erroSenha && <p className="erro">{erroSenha}</p>}

          <div className="login-modal__botoes">
            <button type="button" className="login-modal__cancelar" onClick={onFechar}>
              Cancelar
            </button>
            <button type="submit" className="login-modal__entrar" disabled={enviando}>
              {enviando ? 'Entrando...' : 'Login'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default LoginModal;