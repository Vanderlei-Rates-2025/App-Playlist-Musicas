// Importação de hooks do React, Redux e React Router
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { RootState } from '../store';
import { buscarPopulares } from '../store/slices/musicaSlice';
import { adicionarMusicaPlaylist } from '../store/slices/playlistSlice';
import { Musica } from '../tipos/musica';

// Componente da página inicial/dashboard da aplicação
const Inicio: React.FC = () => {
  // Hooks do Redux para gerenciar estado e dispatch actions
  const dispatch = useDispatch();
  const { usuario } = useSelector((state: RootState) => state.autenticacao);
  const { lista: playlists } = useSelector((state: RootState) => state.playlists);
  const { populares: musicasPopulares, carregando, erro } = useSelector((state: RootState) => state.musica);
  
  // Estados locais do componente
  const [ultimoAcesso, setUltimoAcesso] = useState<string | null>(null);
  const [musicaSelecionada, setMusicaSelecionada] = useState<Musica | null>(null);
  const [mostrarModal, setMostrarModal] = useState(false);
  const [playlistSelecionada, setPlaylistSelecionada] = useState('');
  const [mensagemSucesso, setMensagemSucesso] = useState<string | null>(null);

  // Efeito para carregar dados iniciais
  useEffect(() => {
    // Carrega músicas populares ao montar o componente
    dispatch(buscarPopulares());
    
    // Recupera último acesso do sessionStorage
    const ultimoAcessoSalvo = sessionStorage.getItem('ultimoAcesso');
    setUltimoAcesso(ultimoAcessoSalvo);
    
    // Salva acesso atual no sessionStorage
    const dataAtual = new Date().toLocaleString();
    sessionStorage.setItem('ultimoAcesso', dataAtual);
  }, [dispatch]);

  // Filtra playlists para mostrar apenas as do usuário atual
  const playlistsDoUsuario = playlists.filter(p => p.usuarioId === usuario?.id);

  // Função para abrir modal de adicionar música
  const handleAdicionarMusica = (musica: Musica) => {
    setMusicaSelecionada(musica);
    setMostrarModal(true);
  };

  // Função para confirmar adição de música à playlist
  const handleConfirmarAdicao = () => {
    if (musicaSelecionada && playlistSelecionada) {
      // Dispara action para adicionar música à playlist selecionada
      dispatch(adicionarMusicaPlaylist({ 
        playlistId: playlistSelecionada, 
        musica: musicaSelecionada 
      }));
      
      // Fecha modal e limpa estados
      setMostrarModal(false);
      setMusicaSelecionada(null);
      setPlaylistSelecionada('');
      
      // Mostra mensagem de sucesso temporária
      setMensagemSucesso(`Música "${musicaSelecionada.nome}" adicionada à playlist com sucesso!`);
      setTimeout(() => setMensagemSucesso(null), 3000);
    }
  };

  return (
    <div className="container mx-auto p-4">
      {/* Mensagem de sucesso flutuante */}
      {mensagemSucesso && (
        <div className="fixed top-4 right-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded shadow-lg z-50 animate-fade-in-out">
          {mensagemSucesso}
        </div>
      )}
      
      {/* Banner de boas-vindas com gradiente */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6 rounded-lg shadow-lg mb-8">
        <h1 className="text-3xl font-bold mb-2">Bem-vindo, {usuario?.nome || usuario?.email || 'Usuário'}!</h1>
        <p className="opacity-80">
          {ultimoAcesso 
            ? `Seu último acesso foi em: ${ultimoAcesso}` 
            : 'Este é seu primeiro acesso'}
        </p>
      </div>

      {/* Grid com playlists e músicas populares */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        
        {/* Card: Suas Playlists */}
        <div className="bg-white p-6 rounded-lg shadow border">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Suas Playlists</h2>
            <Link to="/playlists" className="text-blue-500 hover:underline text-sm">
              Ver todas
            </Link>
          </div>
          
          {playlistsDoUsuario.length > 0 ? (
            <div className="space-y-3">
              {/* Lista das primeiras 3 playlists */}
              {playlistsDoUsuario.slice(0, 3).map(playlist => (
                <div key={playlist.id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                  <div>
                    <h3 className="font-medium">{playlist.nome}</h3>
                    <p className="text-sm text-gray-500">{playlist.musicas.length} músicas</p>
                  </div>
                  <Link 
                    to={`/playlists?id=${playlist.id}`}
                    className="bg-blue-100 text-blue-700 px-3 py-1 rounded text-sm hover:bg-blue-200"
                  >
                    Abrir
                  </Link>
                </div>
              ))}
              {/* Mensagem se houver mais playlists */}
              {playlistsDoUsuario.length > 3 && (
                <p className="text-sm text-gray-600 mt-2 text-center">
                  E mais {playlistsDoUsuario.length - 3} playlist(s)...
                </p>
              )}
            </div>
          ) : (
            // Estado vazio - quando não há playlists
            <div className="text-center py-8 text-gray-500">
              <p className="mb-4">Você ainda não tem playlists</p>
              <Link 
                to="/playlists" 
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
              >
                Criar Playlist
              </Link>
            </div>
          )}
        </div>

        {/* Card: Músicas Populares */}
        <div className="bg-white p-6 rounded-lg shadow border">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Músicas Populares</h2>
            <Link to="/musicas" className="text-blue-500 hover:underline text-sm">
              Explorar mais
            </Link>
          </div>
          
          {/* Estados de carregamento, erro e sucesso */}
          {carregando ? (
            <div className="text-center py-8">
              <p className="text-gray-500">Carregando músicas populares...</p>
            </div>
          ) : erro ? (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {erro}
            </div>
          ) : musicasPopulares.length > 0 ? (
            // Lista das primeiras 5 músicas populares
            <div className="space-y-2">
              {musicasPopulares.slice(0, 5).map(musica => (
                <div key={musica.id} className="flex items-center p-2 hover:bg-gray-50 rounded">
                  {musica.imagem && (
                    <img 
                      src={musica.imagem} 
                      alt={musica.nome} 
                      className="w-10 h-10 object-cover rounded mr-3"
                    />
                  )}
                  <div className="flex-grow">
                    <h3 className="font-medium text-sm">{musica.nome}</h3>
                    <p className="text-xs text-gray-500">{musica.artista}</p>
                  </div>
                  {/* Botão para adicionar música à playlist */}
                  <button
                    onClick={() => handleAdicionarMusica(musica)}
                    className="ml-2 bg-green-500 hover:bg-green-600 text-white px-2 py-1 rounded text-xs"
                    disabled={playlistsDoUsuario.length === 0}
                  >
                    + Adicionar
                  </button>
                </div>
              ))}
            </div>
          ) : (
            // Estado vazio - quando não há músicas populares
            <div className="text-center py-8">
              <p className="text-gray-500">Nenhuma música popular encontrada.</p>
            </div>
          )}
          
          {/* Link para explorar todas as músicas */}
          <Link 
            to="/musicas"
            className="block text-center mt-4 bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded"
          >
            Explorar Todas as Músicas
          </Link>
        </div>
      </div>
      
      {/* Seção de recursos disponíveis */}
      <div className="mt-8 bg-white p-6 rounded-lg shadow border">
        <h2 className="text-xl font-bold mb-4">Recursos Disponíveis</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {/* Card: Gerenciar Playlists */}
          <div className="border rounded p-4 bg-blue-50">
            <h3 className="font-bold text-lg mb-2">Gerenciar Playlists</h3>
            <p className="text-sm text-gray-600 mb-4">Crie, edite e organize suas playlists de músicas favoritas.</p>
            <Link 
              to="/playlists" 
              className="block text-center bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
            >
              Minhas Playlists
            </Link>
          </div>
          
          {/* Card: Descobrir Músicas */}
          <div className="border rounded p-4 bg-purple-50">
            <h3 className="font-bold text-lg mb-2">Descobrir Músicas</h3>
            <p className="text-sm text-gray-600 mb-4">Busque por artistas, gêneros ou anos e encontre novas músicas.</p>
            <Link 
              to="/musicas" 
              className="block text-center bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded"
            >
              Explorar Músicas
            </Link>
          </div>
          
          {/* Card: Músicas Populares */}
          <div className="border rounded p-4 bg-green-50">
            <h3 className="font-bold text-lg mb-2">Músicas Populares</h3>
            <p className="text-sm text-gray-600 mb-4">Confira as músicas mais populares do momento.</p>
            <Link 
              to="/musicas" 
              className="block text-center bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
            >
              Ver Populares
            </Link>
          </div>
        </div>
      </div>
      
      {/* Modal para selecionar playlist ao adicionar música */}
      {mostrarModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-lg font-semibold mb-4">Adicionar à Playlist</h3>
            
            {/* Preview da música selecionada */}
            {musicaSelecionada && (
              <div className="flex items-center mb-4 p-2 bg-gray-50 rounded">
                {musicaSelecionada.imagem && (
                  <img 
                    src={musicaSelecionada.imagem} 
                    alt={musicaSelecionada.nome} 
                    className="w-12 h-12 object-cover rounded mr-3"
                  />
                )}
                <div>
                  <h4 className="font-medium">{musicaSelecionada.nome}</h4>
                  <p className="text-sm text-gray-600">{musicaSelecionada.artista}</p>
                </div>
              </div>
            )}
            
            {/* Seleção de playlist */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Selecione uma playlist:
              </label>
              <select
                value={playlistSelecionada}
                onChange={(e) => setPlaylistSelecionada(e.target.value)}
                className="w-full p-2 border rounded"
              >
                <option value="">Escolha uma playlist...</option>
                {playlistsDoUsuario.map(playlist => (
                  <option key={playlist.id} value={playlist.id}>
                    {playlist.nome} ({playlist.musicas.length} músicas)
                  </option>
                ))}
              </select>
            </div>
            
            {/* Botões de ação do modal */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setMostrarModal(false)}
                className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400"
              >
                Cancelar
              </button>
              <button
                onClick={handleConfirmarAdicao}
                disabled={!playlistSelecionada}
                className={`px-4 py-2 rounded text-white ${
                  playlistSelecionada 
                    ? 'bg-green-500 hover:bg-green-600' 
                    : 'bg-gray-400 cursor-not-allowed'
                }`}
              >
                Adicionar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inicio;