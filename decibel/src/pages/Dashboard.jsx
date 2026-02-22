import React, { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  FiHome, FiSearch, FiBook, FiPlay, FiPause, 
  FiChevronDown, FiSkipBack, FiSkipForward, 
  FiRepeat, FiShuffle, FiMoreVertical 
} from 'react-icons/fi';
import './Dashboard.css';

// Assets
import musicaSnooze from '../assets/snooze.mp3'; 
import capaSnooze from '../assets/snooze-capa.webp'; 
import placeholderImg from '../assets/logo.svg';

export default function Dashboard() {
  const location = useLocation();
  const nome = location.state?.nome || "Sales";
  const fotoPerfil = location.state?.foto || placeholderImg;

  const audioRef = useRef(null);
  const [estaTocando, setEstaTocando] = useState(false);
  const [progresso, setProgresso] = useState(0); 
  const [tempoAtual, setTempoAtual] = useState("0:00");
  const [duracaoTotal, setDuracaoTotal] = useState("0:00");
  const [playerExpandido, setPlayerExpandido] = useState(false);

  const [musicaAtual, setMusicaAtual] = useState({
    id: 1,
    titulo: "Snooze",
    artista: "SZA",
    capa: capaSnooze,
    arquivo: musicaSnooze,
    cor: "#233e0d" 
  });

  const musicasMaisEscutadas = [
    { id: 1, titulo: "Snooze", artista: "SZA", capa: capaSnooze, arquivo: musicaSnooze, cor: "#233e0d" },
    { id: 2, titulo: "We owe you...", artista: "Vexx", capa: "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?w=400&q=80", arquivo: "", cor: "#1a1a1a" },
  ];

  const alternarPlayPause = (e) => {
    if (e) e.stopPropagation();
    if (estaTocando) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setEstaTocando(!estaTocando);
  };

  const formatarTempo = (seg) => {
    if (isNaN(seg)) return "0:00";
    const min = Math.floor(seg / 60);
    const s = Math.floor(seg % 60);
    return `${min}:${s < 10 ? '0' : ''}${s}`;
  };

  const atualizarTempo = () => {
    const { currentTime, duration } = audioRef.current;
    if (duration) {
      setProgresso((currentTime / duration) * 100);
      setTempoAtual(formatarTempo(currentTime));
      setDuracaoTotal(formatarTempo(duration));
    }
  };

  const mudarProgresso = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const novoTempo = (x / rect.width) * audioRef.current.duration;
    audioRef.current.currentTime = novoTempo;
  };

  return (
    <div className="dashboard-container" style={{ '--accent-color': musicaAtual.cor }}>
      <audio 
        ref={audioRef} 
        src={musicaAtual.arquivo} 
        onTimeUpdate={atualizarTempo} 
        onEnded={() => setEstaTocando(false)} 
      />

      <div className={`main-view ${playerExpandido ? 'is-blurred' : ''}`}>
        <header className="top-bar">
          <img src={fotoPerfil} alt="Perfil" className="foto-mini" />
          <div className="pills-container">
            <button className="pill ativo">Início</button>
            <button className="pill">Músicas</button>
          </div>
        </header>

        <main className="scroll-content">
          <h2 className="saudacao">{nome}, suas músicas favoritas</h2>
          <div className="grid-musicas">
            {musicasMaisEscutadas.map((m) => (
              <div key={m.id} className="music-row-card" onClick={() => { setMusicaAtual(m); setEstaTocando(true); setTimeout(() => audioRef.current.play(), 50); }}>
                <img src={m.capa} alt={m.titulo} />
                <div className="card-info">
                   <strong>{m.titulo}</strong>
                   <span>{m.artista}</span>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>

      {!playerExpandido && (
        <div className="mini-player-fixed" onClick={() => setPlayerExpandido(true)}>
          <div className="mini-player-inner">
            <img src={musicaAtual.capa} alt="Capa" />
            <div className="mini-text">
              <span className="m-title">{musicaAtual.titulo}</span>
              <span className="m-artist">{musicaAtual.artista}</span>
            </div>
            <button className="mini-play-btn" onClick={alternarPlayPause}>
              {estaTocando ? <FiPause size={22} /> : <FiPlay size={22} />}
            </button>
          </div>
          <div className="mini-progress-track">
             <div className="mini-progress-fill" style={{ width: `${progresso}%` }}></div>
          </div>
        </div>
      )}

      {/* PLAYER EXPANDIDO REFORMULADO */}
      <div className={`full-player ${playerExpandido ? 'is-visible' : ''}`}>
        <div className="player-overlay"></div>
        
        <header className="player-header">
          <button className="icon-btn" onClick={() => setPlayerExpandido(false)}><FiChevronDown size={28}/></button>
          <div className="album-label">
            <img src={fotoPerfil} alt="User" />
          </div>
          <button className="icon-btn"><FiMoreVertical size={24}/></button>
        </header>

        <div className="player-body">
          <div className="cover-wrapper">
            <img src={musicaAtual.capa} alt="Capa" />
          </div>
          
          <div className="track-meta">
            <h2>{musicaAtual.titulo}</h2>
            <p>🔥 {musicaAtual.artista}</p>
          </div>

          <div className="scrubber-section">
            <div className="progress-bg" onClick={mudarProgresso}>
              <div className="progress-line" style={{ width: `${progresso}%` }}>
                <div className="progress-dot"></div>
              </div>
            </div>
            <div className="time-info">
              <span>{tempoAtual}</span>
              <span>{duracaoTotal}</span>
            </div>
          </div>

          <div className="playback-controls">
            <FiShuffle size={24} className="dim" />
            <FiSkipBack size={38} />
            <button className="play-main-btn" onClick={alternarPlayPause}>
              {estaTocando ? <FiPause size={40} /> : <FiPlay size={40} style={{marginLeft: 5}} />}
            </button>
            <FiSkipForward size={38} />
            <FiRepeat size={24} className="dim" />
          </div>

          <div className="footer-actions">
            <button className="action-tag">Mais de: {musicaAtual.artista}</button>
            <button className="action-tag">Letra</button>
          </div>
        </div>
      </div>

      <nav className="dock-nav">
        <div className="nav-item active"><FiHome /><span>Início</span></div>
        <div className="nav-item"><FiSearch /><span>Pesquisar</span></div>
        <div className="nav-item"><FiBook /><span>Biblioteca</span></div>
      </nav>
    </div>
  );
}