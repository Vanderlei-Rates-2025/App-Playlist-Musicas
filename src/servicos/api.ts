import { Musica } from '../tipos/musica';
import { v4 as uuidv4 } from 'uuid';

const API_KEY = '2'; // Chave gratuita da TheAudioDB
const BASE_URL = 'https://www.theaudiodb.com/api/v1/json';

/**
 * Busca artistas por nome
 */
export const buscarArtista = async (nome: string): Promise<any> => {
  try {
    const response = await fetch(`${BASE_URL}/${API_KEY}/search.php?s=${encodeURIComponent(nome)}`);
    const data = await response.json();
    return data.artists || [];
  } catch (erro) {
    console.error('Erro ao buscar artista:', erro);
    throw erro;
  }
};

/**
 * Busca álbuns de um artista pelo ID
 */
export const buscarAlbunsPorArtista = async (artistaId: string): Promise<any> => {
  try {
    const response = await fetch(`${BASE_URL}/${API_KEY}/album.php?i=${artistaId}`);
    const data = await response.json();
    return data.album || [];
  } catch (erro) {
    console.error('Erro ao buscar álbuns:', erro);
    throw erro;
  }
};

/**
 * Busca músicas de um álbum pelo ID
 */
export const buscarMusicasPorAlbum = async (albumId: string): Promise<any> => {
  try {
    const response = await fetch(`${BASE_URL}/${API_KEY}/track.php?m=${albumId}`);
    const data = await response.json();
    return data.track || [];
  } catch (erro) {
    console.error('Erro ao buscar músicas:', erro);
    throw erro;
  }
};

/**
 * Busca músicas por nome do artista
 */
export const buscarMusicasPorArtista = async (nomeArtista: string): Promise<Musica[]> => {
  try {
    const artistas = await buscarArtista(nomeArtista);
    
    if (!artistas.length) {
      return [];
    }
    
    const artistaId = artistas[0].idArtist;
    const albuns = await buscarAlbunsPorArtista(artistaId);
    
    if (!albuns.length) {
      return [];
    }
    
    // Busca músicas do primeiro álbum
    const albumId = albuns[0].idAlbum;
    const musicasApi = await buscarMusicasPorAlbum(albumId);
    
    // Converte para o formato da aplicação
    return musicasApi.map((musica: any) => ({
      id: uuidv4(),
      nome: musica.strTrack,
      artista: musica.strArtist,
      genero: musica.strGenre || 'Desconhecido',
      ano: parseInt(musica.intYearReleased) || new Date().getFullYear(),
      album: musica.strAlbum,
      imagem: musica.strTrackThumb,
      popularidade: Math.floor(Math.random() * 100) // Simulando popularidade
    }));
  } catch (erro) {
    console.error('Erro ao buscar músicas por artista:', erro);
    return [];
  }
};

/**
 * Busca as músicas mais populares (simulado)
 */
export const buscarMusicasPopulares = async (): Promise<Musica[]> => {
  try {
    // Artistas populares para buscar
    const artistasPopulares = ['coldplay', 'ed sheeran', 'beyonce'];
    
    // Busca músicas de cada artista
    const promessas = artistasPopulares.map(artista => buscarMusicasPorArtista(artista));
    const resultados = await Promise.all(promessas);
    
    // Combina os resultados e pega as 10 primeiras músicas
    const musicasPopulares = resultados
      .flat()
      .sort((a, b) => b.popularidade - a.popularidade)
      .slice(0, 10);
    
    return musicasPopulares;
  } catch (erro) {
    console.error('Erro ao buscar músicas populares:', erro);
    return [];
  }
};

/**
 * Busca músicas por filtros
 */
export const buscarMusicasPorFiltro = async (
  filtro: string,
  valor: string
): Promise<Musica[]> => {
  try {
    // Para simplificar, vamos buscar por artista e depois filtrar
    const musicas = await buscarMusicasPorArtista(valor);
    
    if (filtro === 'artista') {
      return musicas;
    }
    
    // Filtra por outros critérios
    return musicas.filter(musica => {
      switch (filtro) {
        case 'nome':
          return musica.nome.toLowerCase().includes(valor.toLowerCase());
        case 'genero':
          return musica.genero.toLowerCase().includes(valor.toLowerCase());
        case 'ano':
          return musica.ano.toString() === valor;
        default:
          return true;
      }
    });
  } catch (erro) {
    console.error('Erro ao buscar músicas por filtro:', erro);
    return [];
  }
};