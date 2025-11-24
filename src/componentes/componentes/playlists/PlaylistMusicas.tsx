// Importação de dependências do React, Redux e React Router
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { RootState } from '../store';
import { removerMusicaPlaylist } from '../store/slices/playlistsSlice';
import { Musica } from '../tipos/musica';

// Componente para exibir e gerenciar as músicas de uma playlist específica
const PlaylistMusicas: React.FC = () => {
  // Hooks do React Router para obter parâmetros da URL e navegação
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  // Hook do Redux para disparar actions
  const dispatch = useDispatch();
  
  // Obtém a lista de playlists do estado global do Redux
  const { lista: playlists } = useSelector((state: RootState) => state.playlists);
  // Encontra a playlist específica baseada no ID da URL
  const playlist = playlists.find(p => p.id === id);

  // Função para remover uma música da playlist
  const handleRemoverMusica = (musicaId: string, musicaNome: string) => {
    // Confirmação do usuário antes de remover
    if (window.confirm(`Remover "${musicaNome}" da playlist?`)) {
      // Dispara action para remover música da playlist
      dispatch(removerMusicaPlaylist({ 
        playlistId: id!, // ← ID da playlist (non-null assertion)
        musicaId // ← ID da música a ser removida
      }));
    }
  };

  // Função para voltar à lista de playlists
  const handleVoltar = () => {
    navigate('/playlists');
  };

  // Renderização condicional se a playlist não for encontrada
  if (!playlist) {
    return (
      <div className="container mx-auto p-4">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Playlist não encontrada</h2>
          <button
            onClick={handleVoltar}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
          >
            Voltar para Playlists
          </button>
        </div>
      </div>
    );
  }

  // Renderização principal do componente
  return (
    <div className="container mx-auto p-4">
      {/* Cabeçalho com botão voltar e informações da playlist */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          {/* Botão voltar com ícone SVG */}
          <button
            onClick={handleVoltar}
            className="text-gray-600 hover:text-gray-800 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          <div>
            {/* Nome da playlist */}
            <h1 className="text-2xl font-bold text-gray-900">{playlist.nome}</h1>
            {/* Contador de músicas com pluralização condicional */}
            <p className="text-gray-600">
              {playlist.musicas.length} música{playlist.musicas.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>
      </div>

      {/* Renderização condicional baseada se a playlist está vazia ou não */}
      {playlist.musicas.length === 0 ? (
        // Estado vazio - quando não há músicas na playlist
        <div className="bg-white rounded-lg shadow border p-8 text-center">
          <div className="text-gray-400 mb-4">
            {/* Ícone de playlist vazia */}
            <svg className="mx-auto h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Playlist vazia</h3>
          <p className="text-gray-500 mb-4">Adicione músicas para começar a curtir sua playlist.</p>
          {/* Botão para navegar para a página de músicas */}
          <button
            onClick={() => navigate('/musicas')}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
          >
            Explorar Músicas
          </button>
        </div>
      ) : (
        // Tabela com lista de músicas quando a playlist não está vazia
        <div className="bg-white rounded-lg shadow border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              {/* Cabeçalho da tabela */}
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Música
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Artista
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Álbum
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Ações
                  </th>
                </tr>
              </thead>
              {/* Corpo da tabela com lista de músicas */}
              <tbody className="bg-white divide-y divide-gray-200">
                {playlist.musicas.map((musica: Musica) => (
                  <tr key={musica.id} className="hover:bg-gray-50 transition-colors">
                    {/* Coluna com informações da música (imagem, nome, gênero) */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {musica.imagem && (
                          <img 
                            src={musica.imagem} 
                            alt={musica.nome} 
                            className="w-10 h-10 object-cover rounded mr-3"
                          />
                        )}
                        <div>
                          <div className="text-sm font-medium text-gray-900">{musica.nome}</div>
                          <div className="text-sm text-gray-500">{musica.genero}</div>
                        </div>
                      </div>
                    </td>
                    {/* Coluna com nome do artista */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{musica.artista}</div>
                    </td>
                    {/* Coluna com nome do álbum */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{musica.album || '-'}</div>
                    </td>
                    {/* Coluna de ações com botão para remover música */}
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <button
                        onClick={() => handleRemoverMusica(musica.id, musica.nome)}
                        className="text-red-600 hover:text-red-900 transition-colors"
                        title="Remover da playlist"
                      >
                        {/* Ícone de lixeira para remover música */}
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlaylistMusicas;