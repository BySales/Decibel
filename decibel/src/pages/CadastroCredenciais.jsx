import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FiEye, FiEyeOff, FiArrowRight, FiArrowLeft } from 'react-icons/fi';
import logo from '../assets/logo.svg';
import './CadastroCredenciais.css';

export default function CadastroCredenciais() {
  const [mostrarSenha, setMostrarSenha] = useState(false);
  
  // NOVO: Estado para guardar o nome digitado
  const [nomeInput, setNomeInput] = useState(''); 

  const location = useLocation();
  const navigate = useNavigate();

  const metodo = location.state?.metodo || 'email'; 

  // Função para ir para a próxima tela enviando o nome
  const irParaPerfil = () => {
    // Navega para '/perfil' e envia o estado 'nome'
    navigate('/perfil', { state: { nome: nomeInput } });
  };

  return (
    <div className="credenciais-container">
      <button className="btn-voltar" onClick={() => navigate(-1)}>
        <FiArrowLeft />
      </button>

      <img src={logo} alt="Decibel Logo" className="logo" />

      <h1 className="titulo">
        Bem-vindo(a) ao <span className="destaque">Decibel</span>
      </h1>

      <form className="formulario" onSubmit={(e) => e.preventDefault()}>
        <div className="grupo-input">
          <label>Seu nome</label>
          {/* ATUALIZADO: O input agora salva o texto no estado 'nomeInput' */}
          <input 
            type="text" 
            placeholder="Como devo te chamar?" 
            value={nomeInput}
            onChange={(e) => setNomeInput(e.target.value)}
          />
        </div>

        {metodo === 'email' ? (
          <div className="grupo-input">
            <label>E-mail</label>
            <input type="email" placeholder="Digite seu E-mail aqui" />
          </div>
        ) : (
          <div className="grupo-input">
            <label>Telefone</label>
            <input type="tel" placeholder="Seu número com DDD" />
          </div>
        )}

        <div className="grupo-input">
          <label>Senha</label>
          <div className="input-com-icone">
            <input 
              type={mostrarSenha ? "text" : "password"} 
              placeholder="É um segredo nosso, ok?" 
            />
            <button 
              type="button" 
              className="btn-olho" 
              onClick={() => setMostrarSenha(!mostrarSenha)}
            >
              {mostrarSenha ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>
        </div>

        <div className="grupo-checkbox">
          <input type="checkbox" id="lembrar" />
          <label htmlFor="lembrar">Lembrar de mim</label>
        </div>

        {/* ATUALIZADO: O botão agora chama a função irParaPerfil */}
        <button type="button" className="btn principal btn-proximo" onClick={irParaPerfil}>
          Proximo <FiArrowRight className="icone-direita" />
        </button>
      </form>
    </div>
  );
}