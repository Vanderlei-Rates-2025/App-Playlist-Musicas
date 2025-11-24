// tipos/musica.ts - Definições de tipos relacionados a músicas

// Interface principal que representa uma música no sistema
export interface Musica {
  id: string;           // ← Identificador único da música
  nome: string;         // ← Nome/título da música
  artista: string;      // ← Nome do artista/banda
  genero: string;       // ← Gênero musical (rock, pop, etc.)
  ano: number;          // ← Ano de lançamento
  album?: string;       // ← Nome do álbum (opcional)
  imagem?: string;      // ← URL da capa/imagem (opcional)
  popularidade?: number;// ← Nível de popularidade (opcional)
}

// Interface que representa o estado das músicas no Redux
export interface EstadoMusicas {
  lista: Musica[];        // ← Lista completa de todas as músicas
  populares: Musica[];    // ← Lista de músicas populares
  filtradas: Musica[];    // ← Lista de músicas filtradas por busca
  carregando: boolean;    // ← Flag indicando se está carregando dados
  erro: string | null;    // ← Mensagem de erro, se houver
}

// Interface para parâmetros de filtro de músicas
export interface FiltrosMusica {
  nome?: string;     // ← Filtro por nome da música
  artista?: string;  // ← Filtro por nome do artista
  genero?: string;   // ← Filtro por gênero musical
  ano?: number;      // ← Filtro por ano de lançamento
}