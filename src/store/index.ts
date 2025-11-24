// store/index.ts - Configuração central da store do Redux
import { configureStore } from '@reduxjs/toolkit';
import autenticacaoReducer from './slices/autenticacaoSlice';
import playlistsReducer from './slices/playlistSlice';
import musicaReducer from './slices/musicaSlice';

// Criação e configuração da store do Redux
export const store = configureStore({
  // Configuração dos reducers - cada um gerencia uma parte do estado global
  reducer: {
    autenticacao: autenticacaoReducer, // ← Estado de autenticação do usuário
    playlists: playlistsReducer,       // ← Estado das playlists
    musica: musicaReducer              // ← Estado das músicas
  },
  
  // Configuração do middleware
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      // Desabilita verificação de serialização para permitir objetos complexos no estado
      serializableCheck: false
    })
});

// Tipos TypeScript para uso em componentes
export type RootState = ReturnType<typeof store.getState>; // ← Tipo do estado global
export type AppDispatch = typeof store.dispatch;           // ← Tipo do dispatch

export default store;