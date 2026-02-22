import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiMail, FiSmartphone } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import logo from '../assets/logo.svg';
import './Cadastro.css';

export default function Cadastro() {
  const navigate = useNavigate();

  return (
    <div className="cadastro-container">
      <img src={logo} alt="Decibel Logo" className="logo" />

      <h1 className="titulo">
        Bem-vindo(a) ao <span className="destaque">Decibel</span>
      </h1>

      <div className="botoes-container">
        <button 
          className="btn principal"
          onClick={() => navigate('/credenciais', { state: { metodo: 'email' } })}
        >
          <FiMail className="icone" /> Cadastrar com o E-mail
        </button>
        
        <button 
          className="btn secundario"
          onClick={() => navigate('/credenciais', { state: { metodo: 'telefone' } })}
        >
          <FiSmartphone className="icone" /> Cadastrar com o telefone
        </button>
        
        <button className="btn secundario">
          <FcGoogle className="icone" /> Cadastrar com o Google
        </button>
      </div>

      <p className="rodape">
        Já possui uma conta? <a href="/login" className="link-login">Login</a>
      </p>
    </div>
  );
}