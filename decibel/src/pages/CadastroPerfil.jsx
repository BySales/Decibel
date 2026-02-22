import React, { useState, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FiEdit2, FiArrowRight } from 'react-icons/fi';
import { IoMdMale, IoMdFemale } from 'react-icons/io'; // Ícones de gênero
import './CadastroPerfil.css';
// Importe uma imagem padrão para quando não tiver foto
import placeholderImg from '../assets/logo.svg'; // Usando a logo como placeholder temporário

export default function CadastroPerfil() {
  const navigate = useNavigate();
  const location = useLocation();
  const fileInputRef = useRef(null);

  // Recupera o nome enviado da tela anterior. Se não tiver, usa "Usuário".
  const nomeUsuario = location.state?.nome || "Usuário";

  // Estados da tela
  const [fotoPerfil, setFotoPerfil] = useState(null);
  const [genero, setGenero] = useState('neutro'); // 'masculino', 'feminino', 'neutro'

  // Função que abre o seletor de arquivos escondido
  const handleClickFoto = () => {
    fileInputRef.current.click();
  };

  // Função que gera a pré-visualização da imagem/gif escolhido
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const previewUrl = URL.createObjectURL(file);
      setFotoPerfil(previewUrl);
    }
  };

  // Função para finalizar e mostrar a lógica "pessoal" funcionando (Simulação)
const finalizarCadastro = () => {
    navigate('/confirmacao', { 
      state: { 
        nome: nomeUsuario, 
        foto: fotoPerfil, 
        genero: genero 
      } 
    });
  };

  return (
    <div className="perfil-container">
      <h1 className="titulo-perfil">
        <span className="destaque">{nomeUsuario}</span>, vamos adicionar uma foto de perfil?
      </h1>

      {/* Área da Foto */}
      <div className="foto-wrapper" onClick={handleClickFoto}>
        <img 
          src={fotoPerfil || placeholderImg} 
          alt="Foto de Perfil" 
          className={`foto-circulo ${fotoPerfil ? 'com-foto' : 'placeholder'}`}
        />
        <div className="icone-edit">
          <FiEdit2 />
        </div>
        {/* Input escondido que aceita imagens e GIFs */}
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          accept="image/png, image/jpeg, image/gif"
          style={{ display: 'none' }} 
        />
      </div>

      {/* Seleção de Gênero */}
      <h2 className="subtitulo-genero">Como você prefere ser tratado(a)?</h2>
      
      <div className="botoes-genero-container">
        <button 
          className={`btn-genero ${genero === 'masculino' ? 'selecionado' : ''}`}
          onClick={() => setGenero('masculino')}
        >
          <IoMdMale size={30} />
        </button>
        <button 
          className={`btn-genero ${genero === 'feminino' ? 'selecionado' : ''}`}
          onClick={() => setGenero('feminino')}
        >
          <IoMdFemale size={30} />
        </button>
      </div>

      <button className="btn-link-neutro" onClick={() => setGenero('neutro')}>
        Prefiro não informar
      </button>

      <p className="disclaimer">
        “Usamos isso apenas para mensagens no app”
      </p>

      {/* Botões de Rodapé */}
      <div className="rodape-botoes">
        <button className="btn secundario pular" onClick={finalizarCadastro}>
          Pular Personalização <FiArrowRight className="icone-direita-btn" />
        </button>
        <button className="btn principal proximo" onClick={finalizarCadastro}>
          Proximo <FiArrowRight className="icone-direita-btn" />
        </button>
      </div>
    </div>
  );
}