// Importação de hooks do React e Redux
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { buscarPopulares, buscarPorFiltro } from '../store/slices/musicaSlice';
import { adicionarMusicaPlaylist } from '../store/slices/playlistSlice';
import { Musica } from '../tipos/musica';

// Componente para explorar e gerenciar músicas
const Musicas: React.FC = () => {
  // Hooks do Redux para estado e dispatch
  const dispatch = useDispatch();
  const { populares, filtradas, carregando, erro } = useSelector((state: RootState) => state.musica);
  const { lista: playlists } = useSelector((state: RootState) => state.playlists);
  const { usuario } = useSelector((state: RootState) => state.autenticacao);
  
  // Estados locais para filtros e seleções
  const [filtro, setFiltro] = useState('artista'); // ← Tipo de filtro (artista, nome, gênero, ano)
  const [termoBusca, setTermoBusca] = useState(''); // ← Termo de busca digitado pelo usuário
  const [playlistSelecionada, setPlaylistSelecionada] = useState(''); // ← Playlist selecionada para adicionar músicas

  // Carrega músicas populares quando o componente é montado
  useEffect(() => {
    dispatch(buscarPopulares());
  }, [dispatch]);
  
  // Filtra playlists para mostrar apenas as do usuário atual
  const playlistsDoUsuario = playlists.filter(p => p.usuarioId === usuario?.id);
  
  // Função para executar busca com filtros
  const handleBuscar = () => {
    if (termoBusca.trim()) {
      dispatch(buscarPorFiltro({ filtro, valor: termoBusca }));
    }
  };
  
  // Função para adicionar música à playlist selecionada
  const handleAdicionarMusica = (musica: Musica) => {
    if (playlistSelecionada) {
      dispatch(adicionarMusicaPlaylist({
        playlistId: playlistSelecionada,
        musica
      }));
      
      alert(`Música "${musica.nome}" adicionada à playlist com sucesso!`);
    } else {
      alert('Selecione uma playlist para adicionar a música.');
    }
  };
  
  // Função auxiliar para renderizar lista de músicas
  const renderizarListaMusicas = (musicas: Musica[], titulo: string) => (
    <div className="mt-6">
      <h2 className="text-xl font-bold mb-4">{titulo}</h2>
      {musicas.length > 0 ? (
        // Grid responsivo para exibir músicas
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {musicas.map(musica => (
            <div key={musica.id} className="border rounded p-4">
              {/* Imagem da música se disponível */}
              {musica.imagem && (
                <img 
                  src={musica.imagem} 
                  alt={`${musica.nome} - ${musica.artista}`}
                  className="w-full h-40 object-cover mb-2 rounded"
                />
              )}
              {/* Informações da música */}
              <h3 className="font-semibold">{musica.nome}</h3>
              <p className="text-sm text-gray-600">{musica.artista}</p>
              <p className="text-xs text-gray-500">{musica.genero} • {musica.ano}</p>
              
              {/* Botão para adicionar à playlist */}
              <div className="mt-3 flex justify-end">
                <button
                  onClick={() => handleAdicionarMusica(musica)}
                  className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm"
                >
                  Adicionar à Playlist
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500">Nenhuma música encontrada.</p>
      )}
    </div>
  );
  
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">Músicas</h1>
      
      {/* Exibe mensagem de erro se houver */}
      {erro && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">{erro}</div>}
      
      {/* Seção de busca e filtros */}
      <div className="bg-gray-100 p-4 rounded">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Grupo de busca */}
          <div className="flex-grow">
            <div className="flex">
              {/* Select para escolher tipo de filtro */}
              <select
                value={filtro}
                onChange={(e) => setFiltro(e.target.value)}
                className="border rounded-l px-3 py-2"
              >
                <option value="artista">Artista</option>
                <option value="nome">Nome</option>
                <option value="genero">Gênero</option>
                <option value="ano">Ano</option>
              </select>
              {/* Input para termo de busca */}
              <input
                type="text"
                value={termoBusca}
                onChange={(e) => setTermoBusca(e.target.value)}
                placeholder={`Buscar por ${filtro}...`}
                className="flex-grow border-t border-b border-r px-3 py-2"
              />
              {/* Botão de busca */}
              <button
                onClick={handleBuscar}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-r"
              >
                Buscar
              </button>
            </div>
          </div>
          
          {/* Select para escolher playlist */}
          <div className="md:w-1/3">
            <select
              value={playlistSelecionada}
              onChange={(e) => setPlaylistSelecionada(e.target.value)}
              className="w-full border rounded px-3 py-2"
            >
              <option value="">Selecione uma playlist...</option>
              {playlistsDoUsuario.map(playlist => (
                <option key={playlist.id} value={playlist.id}>
                  {playlist.nome}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
      
      {/* Estados de carregamento e exibição das listas */}
      {carregando ? (
        <div className="text-center p-8">
          <p className="text-gray-600">Carregando músicas...</p>
        </div>
      ) : (
        <>
          {/* Exibe resultados da busca se houver */}
          {filtradas.length > 0 && renderizarListaMusicas(filtradas, 'Resultados da Busca')}
          {/* Exibe músicas populares se houver */}
          {populares.length > 0 && renderizarListaMusicas(populares, 'Músicas Populares')}
        </>
      )}
    </div>
  );
};

export default Musicas;