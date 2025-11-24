// tipos/playlist.ts - Definições de tipos relacionados a playlists

// Importação do tipo Musica para composição
import { Musica } from './musica';

// Interface principal que representa uma playlist no sistema
export interface Playlist {
  id: string;           // ← Identificador único da playlist
  nome: string;         // ← Nome da playlist
  usuarioId: string;    // ← ID do usuário proprietário da playlist
  musicas: Musica[];    // ← Array de músicas pertencentes à playlist
}

// Interface que representa o estado das playlists no Redux
export interface EstadoPlaylists {
  lista: Playlist[];              // ← Lista completa de todas as playlists
  playlistAtual: Playlist | null; // ← Playlist atualmente selecionada/visualizada
  carregando: boolean;            // ← Flag indicando se está carregando dados
  erro: string | null;            // ← Mensagem de erro, se houver
}