// Importação de dependências do React e Redux
import React from 'react';
import { useDispatch } from 'react-redux';
import { removerPlaylist } from '../store/slices/playlistSlice'; // ← Importação da action para remover playlist
import { Playlist } from '../tipos/playlist'; // ← Interface/Tipo da playlist

// Interface que define as props do componente
interface ItemPlaylistProps {
  playlist: Playlist;           // ← Objeto playlist com dados completos
  onVerDetalhes: (playlistId: string) => void; // ← Callback para ver detalhes
}

// Componente funcional que representa um item individual de playlist
const ItemPlaylist: React.FC<ItemPlaylistProps> = ({ playlist, onVerDetalhes }) => {
  const dispatch = useDispatch(); // ← Hook do Redux para disparar actions

  // Função para lidar com a remoção da playlist
  const handleRemoverPlaylist = () => {
    // Confirmação do usuário antes de excluir
    if (window.confirm(`Tem certeza que deseja excluir a playlist "${playlist.nome}"?`)) {
      dispatch(removerPlaylist(playlist.id)); // ← Dispara action de remoção
    }
  };

  return (
    // Container principal do item com estilos de card
    <div className="bg-white rounded-lg shadow border p-4 hover:shadow-md transition-shadow">
      
      {/* Cabeçalho com nome da playlist e botão de excluir */}
      <div className="flex justify-between items-start mb-3">
        <h3 className="font-semibold text-lg text-gray-800">{playlist.nome}</h3>
        {/* Botão de excluir com ícone SVG */}
        <button
          onClick={handleRemoverPlaylist}
          className="text-red-500 hover:text-red-700 text-sm transition-colors"
          title="Excluir playlist"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
      
      {/* Contador de músicas com pluralização condicional */}
      <p className="text-gray-600 text-sm mb-4">
        {playlist.musicas.length} música{playlist.musicas.length !== 1 ? 's' : ''}
      </p>
      
      {/* Botão para ver detalhes da playlist */}
      <button 
        onClick={() => onVerDetalhes(playlist.id)}
        className="w-full bg-blue-100 text-blue-700 py-2 rounded text-sm hover:bg-blue-200 transition-colors font-medium"
      >
        Ver Detalhes
      </button>
    </div>
  );
};

export default ItemPlaylist;

