// Importação de hooks do React, Redux e bibliotecas auxiliares
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { v4 as uuidv4 } from 'uuid'; // ← Biblioteca para gerar IDs únicos
import { 
  adicionarPlaylist, 
  atualizarPlaylist, 
  removerPlaylist,
  selecionarPlaylist,
  carregarPlaylists
} from '../store/slices/playlistSlice';
import { RootState } from '../store';
import { Playlist } from '../tipos';

// Componente principal para gerenciar playlists
const Playlists = () => {
  const dispatch = useDispatch();
  
  // CORREÇÃO: mudado de state.playlist para state.playlists
  // Obtém o estado das playlists do Redux
  const playlistsState = useSelector((state: RootState) => state.playlists);
  const { usuario } = useSelector((state: RootState) => state.autenticacao);
  
  // CORREÇÃO: acesso seguro às propriedades com fallback
  const playlists = playlistsState?.lista || []; // ← Lista completa de playlists
  const carregando = playlistsState?.carregando || false; // ← Estado de carregamento
  
  // Estados locais do componente
  const [novaPlaylist, setNovaPlaylist] = useState(''); // ← Nome da nova playlist
  const [playlistEditando, setPlaylistEditando] = useState<Playlist | null>(null); // ← Playlist sendo editada
  const [modoEdicao, setModoEdicao] = useState(false); // ← Modo de edição ativo/inativo
  
  // Efeito para carregar playlists quando o usuário estiver disponível
  useEffect(() => {
    console.log('🔍 useEffect - Usuário mudou:', usuario);
    if (usuario?.id) {
      console.log('🚀 Disparando carregarPlaylists para usuário:', usuario.id);
      dispatch(carregarPlaylists(usuario.id)); // ← Carrega playlists do usuário
    }
  }, [usuario?.id, dispatch]);

  // Efeito para debug - monitora mudanças nos estados
  useEffect(() => {
    console.log('=== DEBUG PLAYSLISTS ===');
    console.log('👤 Usuário:', usuario);
    console.log('📋 Todas as playlists:', playlists);
    console.log('🔄 Carregando:', carregando);
    console.log('🆔 ID do usuário atual:', usuario?.id);
    
    // Filtrar playlists do usuário para debug
    const playlistsDoUsuario = playlists.filter(p => p.usuarioId === usuario?.id);
    console.log('🎵 Playlists do usuário:', playlistsDoUsuario);
    console.log('=== FIM DEBUG ===');
  }, [usuario, playlists, carregando]);

  // Verificar se usuário está autenticado
  if (!usuario || !usuario.id) {
    return (
      <div className="playlists-container">
        <h1>Minhas Playlists</h1>
        <p className="mensagem-vazia">Você precisa estar logado para ver suas playlists.</p>
      </div>
    );
  }

  // Filtrar apenas playlists do usuário logado
  const playlistsDoUsuario = playlists.filter(p => p.usuarioId === usuario.id);
  console.log('🎵 Playlists filtradas para renderização:', playlistsDoUsuario);

  // Função para submeter o formulário (criar ou editar playlist)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // ← Previne recarregamento da página
    
    if (!novaPlaylist.trim()) return; // ← Validação de campo não vazio
    
    console.log('📝 Submetendo playlist:', novaPlaylist);
    console.log('👤 ID do usuário:', usuario.id);
    
    if (modoEdicao && playlistEditando) {
      // Modo edição - atualiza playlist existente
      console.log('✏️ Editando playlist:', playlistEditando.id);
      const playlistAtualizada = {
        ...playlistEditando,
        nome: novaPlaylist
      };
      
      dispatch(atualizarPlaylist(playlistAtualizada));
    } else {
      // Modo criação - cria nova playlist
      const novaPlaylistObj: Playlist = {
        id: uuidv4(), // ← Gera ID único
        nome: novaPlaylist,
        usuarioId: usuario.id, // ← Associa ao usuário atual
        musicas: [] // ← Inicia com lista vazia de músicas
      };
      
      console.log('➕ Adicionando nova playlist:', novaPlaylistObj);
      dispatch(adicionarPlaylist(novaPlaylistObj));
    }
    
    // Limpa estados após submissão
    setNovaPlaylist('');
    setModoEdicao(false);
    setPlaylistEditando(null);
  };

  // Função para iniciar edição de uma playlist
  const iniciarEdicao = (playlist: Playlist) => {
    console.log('✏️ Iniciando edição da playlist:', playlist);
    setPlaylistEditando(playlist);
    setNovaPlaylist(playlist.nome); // ← Preenche input com nome atual
    setModoEdicao(true); // ← Ativa modo edição
  };

  // Função para cancelar edição
  const cancelarEdicao = () => {
    setPlaylistEditando(null);
    setNovaPlaylist('');
    setModoEdicao(false);
  };

  // Função para excluir playlist com confirmação
  const excluirPlaylist = (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir esta playlist?')) {
      console.log('🗑️ Excluindo playlist:', id);
      dispatch(removerPlaylist(id));
    }
  };

  // Função para ver detalhes da playlist
  const verDetalhes = (id: string) => {
    console.log('👀 Ver detalhes da playlist:', id);
    dispatch(selecionarPlaylist(id)); // ← Seleciona playlist no estado
  };

  return (
    <div className="playlists-container">
      <h1>Minhas Playlists</h1>
      
      {/* Indicador de carregamento */}
      {carregando && <p>Carregando playlists...</p>}
      
      {/* Formulário para criar/editar playlists */}
      <form onSubmit={handleSubmit} className="form-playlist">
        <input
          type="text"
          value={novaPlaylist}
          onChange={(e) => setNovaPlaylist(e.target.value)}
          placeholder={modoEdicao ? "Editar nome da playlist" : "Nome da nova playlist"}
          required
        />
        
        {/* Botões do formulário */}
        <div className="botoes-form">
          <button type="submit" className="btn-salvar">
            {modoEdicao ? 'Atualizar' : 'Criar'}
          </button>
          
          {/* Botão cancelar só aparece no modo edição */}
          {modoEdicao && (
            <button 
              type="button" 
              className="btn-cancelar"
              onClick={cancelarEdicao}
            >
              Cancelar
            </button>
          )}
        </div>
      </form>
      
      {/* Lista de playlists */}
      <div className="lista-playlists">
        {playlistsDoUsuario.length === 0 ? (
          // Estado vazio - sem playlists
          <div>
            <p className="mensagem-vazia">Você ainda não tem playlists. Crie uma agora!</p>
            {/* Debug info */}
            <p style={{fontSize: '12px', color: '#666'}}>
              Debug: {playlists.length} playlists totais, {playlistsDoUsuario.length} do usuário
            </p>
          </div>
        ) : (
          // Lista de playlists do usuário
          playlistsDoUsuario.map(playlist => (
            <div key={playlist.id} className="card-playlist">
              {/* Informações da playlist */}
              <div className="info-playlist">
                <h3>{playlist.nome}</h3>
                <p>{playlist.musicas.length} músicas</p>
              </div>
              
              {/* Botões de ação */}
              <div className="acoes-playlist">
                <button 
                  onClick={() => verDetalhes(playlist.id)}
                  className="btn-detalhes"
                >
                  Ver Detalhes
                </button>
                
                <button 
                  onClick={() => iniciarEdicao(playlist)}
                  className="btn-editar"
                >
                  Editar
                </button>
                
                <button 
                  onClick={() => excluirPlaylist(playlist.id)}
                  className="btn-excluir"
                >
                  Excluir
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Playlists;