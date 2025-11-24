// store/slices/playlistSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Playlist, EstadoPlaylists } from '../../tipos/playlist';
import { Musica } from '../../tipos/musica';
import { obterDoLocalStorage, salvarNoLocalStorage } from '../../servicos/localStorage';

const estadoInicial: EstadoPlaylists = {
  lista: [], // REQUISITO: Iniciar vazio - será carregado do LocalStorage
  playlistAtual: null,
  carregando: false,
  erro: null
};

const playlistSlice = createSlice({
  name: 'playlists', // Nome no plural para bater com o store
  initialState: estadoInicial,
  reducers: {
    // REQUISITO: Carregar playlists do LocalStorage filtrando por usuário
    carregarPlaylists: (state, action: PayloadAction<string>) => {
      state.carregando = true;
      state.erro = null;
      
      try {
        // REQUISITO: Carregar do LocalStorage ou iniciar vazio
        const todasPlaylists = obterDoLocalStorage<Playlist[]>('playlists') || [];
        const usuarioId = action.payload;
        
        // REQUISITO: Apenas o usuário criador pode acessar suas playlists
        state.lista = todasPlaylists.filter(p => p.usuarioId === usuarioId);
        state.carregando = false;
        
        console.log('✅ Playlists carregadas do localStorage:', state.lista.length);
      } catch (error) {
        state.carregando = false;
        state.erro = 'Erro ao carregar playlists';
        console.error('❌ Erro ao carregar playlists:', error);
      }
    },

    // REQUISITO: CRUD - Create
    adicionarPlaylist: (state, action: PayloadAction<Playlist>) => {
      try {
        // REQUISITO: Estrutura da playlist conforme documento
        const novaPlaylist: Playlist = {
          id: action.payload.id,
          nome: action.payload.nome,
          usuarioId: action.payload.usuarioId,
          musicas: action.payload.musicas || [] // Array de músicas
        };
        
        state.lista.push(novaPlaylist);
        
        // REQUISITO: Persistir alterações no LocalStorage
        // Carregar todas as playlists existentes e adicionar a nova
        const todasPlaylists = obterDoLocalStorage<Playlist[]>('playlists') || [];
        todasPlaylists.push(novaPlaylist);
        salvarNoLocalStorage('playlists', todasPlaylists);
        
        console.log('✅ Playlist adicionada:', novaPlaylist);
      } catch (error) {
        state.erro = 'Erro ao adicionar playlist';
        console.error('❌ Erro ao adicionar playlist:', error);
      }
    },

    // REQUISITO: CRUD - Update
    atualizarPlaylist: (state, action: PayloadAction<Playlist>) => {
      try {
        const index = state.lista.findIndex(p => p.id === action.payload.id);
        if (index !== -1) {
          // REQUISITO: Apenas o criador pode editar (verificação deve ser feita no componente)
          state.lista[index] = action.payload;
          
          // REQUISITO: Persistir alterações no LocalStorage
          const todasPlaylists = obterDoLocalStorage<Playlist[]>('playlists') || [];
          const todasIndex = todasPlaylists.findIndex(p => p.id === action.payload.id);
          if (todasIndex !== -1) {
            todasPlaylists[todasIndex] = action.payload;
          }
          salvarNoLocalStorage('playlists', todasPlaylists);
          
          console.log('✅ Playlist atualizada:', action.payload);
        }
      } catch (error) {
        state.erro = 'Erro ao atualizar playlist';
        console.error('❌ Erro ao atualizar playlist:', error);
      }
    },

    // REQUISITO: CRUD - Delete
    removerPlaylist: (state, action: PayloadAction<string>) => {
      try {
        state.lista = state.lista.filter(p => p.id !== action.payload);
        
        // REQUISITO: Persistir alterações no LocalStorage
        const todasPlaylists = obterDoLocalStorage<Playlist[]>('playlists') || [];
        const playlistsAtualizadas = todasPlaylists.filter(p => p.id !== action.payload);
        salvarNoLocalStorage('playlists', playlistsAtualizadas);
        
        console.log('✅ Playlist removida:', action.payload);
      } catch (error) {
        state.erro = 'Erro ao remover playlist';
        console.error('❌ Erro ao remover playlist:', error);
      }
    },

    // REQUISITO: Selecionar playlist para detalhes
    selecionarPlaylist: (state, action: PayloadAction<string>) => {
      state.playlistAtual = state.lista.find(p => p.id === action.payload) || null;
    },

    // REQUISITO: Adicionar música da API à playlist
    adicionarMusicaPlaylist: (state, action: PayloadAction<{playlistId: string, musica: Musica}>) => {
      try {
        const { playlistId, musica } = action.payload;
        const playlist = state.lista.find(p => p.id === playlistId);
        
        if (playlist) {
          // REQUISITO: Estrutura da música conforme API TheAudioDB
          const novaMusica: Musica = {
            id: musica.id,
            nome: musica.nome,
            artista: musica.artista,
            genero: musica.genero,
            ano: musica.ano
          };
          
          // Evitar duplicatas
          if (!playlist.musicas.some(m => m.id === musica.id)) {
            playlist.musicas.push(novaMusica);
            
            // Atualizar playlist atual se for a mesma
            if (state.playlistAtual?.id === playlistId) {
              state.playlistAtual = playlist;
            }
            
            // REQUISITO: Persistir no LocalStorage
            const todasPlaylists = obterDoLocalStorage<Playlist[]>('playlists') || [];
            const playlistStorage = todasPlaylists.find(p => p.id === playlistId);
            if (playlistStorage) {
              if (!playlistStorage.musicas.some(m => m.id === musica.id)) {
                playlistStorage.musicas.push(novaMusica);
              }
              salvarNoLocalStorage('playlists', todasPlaylists);
            }
            
            console.log('✅ Música adicionada à playlist:', novaMusica);
          }
        }
      } catch (error) {
        state.erro = 'Erro ao adicionar música à playlist';
        console.error('❌ Erro ao adicionar música:', error);
      }
    },

    // REQUISITO: Remover música da playlist
    removerMusicaPlaylist: (state, action: PayloadAction<{playlistId: string, musicaId: string}>) => {
      try {
        const { playlistId, musicaId } = action.payload;
        const playlist = state.lista.find(p => p.id === playlistId);
        
        if (playlist) {
          playlist.musicas = playlist.musicas.filter(m => m.id !== musicaId);
          
          // Atualizar playlist atual se for a mesma
          if (state.playlistAtual?.id === playlistId) {
            state.playlistAtual = playlist;
          }
          
          // REQUISITO: Persistir no LocalStorage
          const todasPlaylists = obterDoLocalStorage<Playlist[]>('playlists') || [];
          const playlistStorage = todasPlaylists.find(p => p.id === playlistId);
          if (playlistStorage) {
            playlistStorage.musicas = playlistStorage.musicas.filter(m => m.id !== musicaId);
            salvarNoLocalStorage('playlists', todasPlaylists);
          }
          
          console.log('✅ Música removida da playlist:', musicaId);
        }
      } catch (error) {
        state.erro = 'Erro ao remover música da playlist';
        console.error('❌ Erro ao remover música:', error);
      }
    },

    // Limpar erros
    limparErro: (state) => {
      state.erro = null;
    }
  }
});

export const { 
  carregarPlaylists,
  adicionarPlaylist,
  atualizarPlaylist,
  removerPlaylist,
  selecionarPlaylist,
  adicionarMusicaPlaylist,
  removerMusicaPlaylist,
  limparErro
} = playlistSlice.actions;

export default playlistSlice.reducer;