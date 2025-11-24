// Importação de dependências do React e React Router
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { logout } from '../store/slices/autenticacaoSlice';

// Componente de barra de navegação da aplicação
const Navbar: React.FC = () => {
  // Obtém estado de autenticação do Redux (se usuário está logado e dados do usuário)
  const { logado, usuario } = useSelector((state: RootState) => state.autenticacao);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Função para fazer logout do usuário
  const handleLogout = () => {
    dispatch(logout()); // ← Dispara action de logout no Redux
    navigate('/login'); // ← Redireciona para página de login
  };

  // Se usuário não está logado, não renderiza a navbar
  if (!logado) return null;

  return (
    // Barra de navegação com estilos do Tailwind CSS
    <nav className="bg-gray-800 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        
        {/* Lado esquerdo: Logo e links de navegação */}
        <div className="flex items-center space-x-4">
          {/* Logo/Link para página inicial */}
          <Link to="/" className="text-xl font-bold">
            Playlist App
          </Link>
          
          {/* Links de navegação principais */}
          <div className="flex space-x-4">
            <Link to="/" className="hover:text-gray-300">
              Início
            </Link>
            <Link to="/playlists" className="hover:text-gray-300">
              Minhas Playlists
            </Link>
            <Link to="/musicas" className="hover:text-gray-300">
              Músicas
            </Link>
          </div>
        </div>

        {/* Lado direito: Informações do usuário e botão de logout */}
        <div className="flex items-center space-x-4">
          {/* Exibe saudação com nome do usuário se disponível */}
          {usuario && (
            <span className="text-sm">Olá, {usuario.nome}</span>
          )}
          
          {/* Botão para fazer logout */}
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-sm"
          >
            Sair
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;