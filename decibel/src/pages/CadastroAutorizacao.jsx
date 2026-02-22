import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FiSlash, FiCheck } from 'react-icons/fi';
import logo from '../assets/logo.svg';
import './CadastroAutorizacao.css';

export default function CadastroAutorizacao() {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Resgata o nome que veio da tela de confirmação
  const nome = location.state?.nome || "Usuário";

  // Função que lida com a resposta do usuário
  const processarDecisao = (autorizado) => {
    // Independentemente de autorizar ou não agora, vamos para o app.
    // Levamos o 'nome' e repassamos o que veio no 'location'
    navigate('/dashboard', { state: { ...location.state } });
  };

  return (
    <div className="autorizacao-container">
      <h1 className="titulo-autorizacao">
        <span className="destaque">{nome}</span>, precisamos de sua autorização para ver as músicas do seu celular
      </h1>

      <p className="subtitulo-autorizacao">
        Com isso, você pode aproveitar suas músicas usando o <span className="destaque">Decibel</span> 
        <img src={logo} alt="Mini Logo" className="mini-logo-inline" />
      </p>

      {/* O Círculo Vazio para a futura ilustração */}
      <div className="ilustracao-placeholder"></div>

      <div className="rodape-botoes">
        <button className="btn secundario" onClick={() => processarDecisao(false)}>
          Nah, tô fora <FiSlash className="icone-direita" />
        </button>
        
        <button className="btn outline-vermelho" onClick={() => processarDecisao(true)}>
          Eu autorizo <FiCheck className="icone-direita" />
        </button>
      </div>
    </div>
  );
}