import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import ItemPlaylist from './ItemPlaylist';
import { useNavigate } from 'react-router-dom';

interface ListaPlaylistsProps {
  onVerDetalhes: (playlistId: string) => void;
}

const ListaPlaylists: React.FC<ListaPlaylistsProps> = ({ onVerDetalhes }) => {
  const { usuario } = useSelector((state: RootState) => state.autenticacao);
  const { lista: playlists } = useSelector((state: RootState) => state.playlists);
  const navigate = useNavigate();

  // Filtrar playlists do usuário atual
  const playlistsDoUsuario = playlists.filter(p => p.usuarioId === usuario?.id);

  if (playlistsDoUsuario.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-lg shadow border">
        <div className="text-gray-500 mb-6">
          <svg className="mx-auto h-16 w-16 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhuma playlist criada</h3>
        <p className="text-gray-500 mb-6 max-w-md mx-auto">
          Comece criando sua primeira playlist para organizar suas músicas favoritas.
        </p>
        <button
          onClick={() => navigate('/playlists')}
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
        >
          Criar Primeira Playlist
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {playlistsDoUsuario.map(playlist => (
        <ItemPlaylist 
          key={playlist.id} 
          playlist={playlist} 
          onVerDetalhes={onVerDetalhes}
        />
      ))}
    </div>
  );
};

export default ListaPlaylists;
