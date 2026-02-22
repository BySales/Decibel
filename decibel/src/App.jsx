import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Cadastro from './pages/Cadastro';
import CadastroCredenciais from './pages/CadastroCredenciais';
import CadastroPerfil from './pages/CadastroPerfil';
import CadastroConfirmacao from './pages/CadastroConfirmacao';
import CadastroAutorizacao from './pages/CadastroAutorizacao';
import Dashboard from './pages/Dashboard'; // A tela principal do Player

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Cadastro />} />
        <Route path="/credenciais" element={<CadastroCredenciais />} />
        <Route path="/perfil" element={<CadastroPerfil />} />
        <Route path="/confirmacao" element={<CadastroConfirmacao />} />
        <Route path="/autorizacao" element={<CadastroAutorizacao />} />
        {/* A nova rota base do app */}
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;