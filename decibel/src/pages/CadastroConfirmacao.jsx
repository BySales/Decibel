import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FiArrowRight, FiCamera } from 'react-icons/fi';
import './CadastroConfirmacao.css';
import placeholderImg from '../assets/logo.svg';

export default function CadastroConfirmacao() {
  const location = useLocation();
  const navigate = useNavigate();

  // Resgatando os dados da tela anterior
  const nome = location.state?.nome || "Usuário";
  const foto = location.state?.foto || placeholderImg;
  const genero = location.state?.genero || "neutro";

  // O cérebro da personalização
  let adjetivo = "incrível"; // Padrão se for neutro
  if (genero === 'masculino') {
    adjetivo = "lindo";
  } else if (genero === 'feminino') {
    adjetivo = "linda";
  }

  return (
    <div className="confirmacao-container">
      <h1 className="titulo-confirmacao">
        Nossa <span className="destaque">{nome}</span>, você está {adjetivo} nessa foto
      </h1>

      <img 
        src={foto} 
        alt="Foto de Perfil" 
        className="foto-final"
      />

      <p className="texto-informativo">
        Você pode alterar a qualquer momento nas configurações, ok?
      </p>

      <div className="rodape-botoes">
        <button className="btn secundario" onClick={() => navigate(-1)}>
          Tirar outra foto <FiCamera className="icone-direita-btn" />
        </button>
        <button 
          className="btn principal" 
          onClick={() => navigate('/autorizacao', { state: { nome: nome } })}
        >
          Finalizar <FiArrowRight className="icone-direita-btn" />
        </button>
      </div>
    </div>
  );
}