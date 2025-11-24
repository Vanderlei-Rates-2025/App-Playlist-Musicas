import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { EstadoMusicas, Musica, FiltrosMusica } from '../../tipos/musica';
import { buscarMusicasPorArtista, buscarMusicasPopulares, buscarMusicasPorFiltro } from '../../servicos/api';

const estadoInicial: EstadoMusicas = {
  lista: [],
  populares: [],
  filtradas: [],
  carregando: false,
  erro: null
};

// Thunks
export const buscarPopulares = createAsyncThunk(
  'musica/buscarPopulares',
  async () => {
    return await buscarMusicasPopulares();
  }
);

export const buscarPorArtista = createAsyncThunk(
  'musica/buscarPorArtista',
  async (artista: string) => {
    return await buscarMusicasPorArtista(artista);
  }
);

export const buscarPorFiltro = createAsyncThunk(
  'musica/buscarPorFiltro',
  async ({ filtro, valor }: { filtro: string; valor: string }) => {
    return await buscarMusicasPorFiltro(filtro, valor);
  }
);

const musicaSlice = createSlice({
  name: 'musica',
  initialState: estadoInicial,
  reducers: {
    limparFiltradas: (state) => {
      state.filtradas = [];
    },
    definirErro: (state, action: PayloadAction<string>) => {
      state.erro = action.payload;
      state.carregando = false;
    }
  },
  extraReducers: (builder) => {
    builder
      // Buscar músicas populares
      .addCase(buscarPopulares.pending, (state) => {
        state.carregando = true;
        state.erro = null;
      })
      .addCase(buscarPopulares.fulfilled, (state, action) => {
        state.populares = action.payload;
        state.carregando = false;
      })
      .addCase(buscarPopulares.rejected, (state, action) => {
        state.erro = action.error.message || 'Erro ao buscar músicas populares';
        state.carregando = false;
      })
      
      // Buscar por artista
      .addCase(buscarPorArtista.pending, (state) => {
        state.carregando = true;
        state.erro = null;
      })
      .addCase(buscarPorArtista.fulfilled, (state, action) => {
        state.lista = action.payload;
        state.filtradas = action.payload;
        state.carregando = false;
      })
      .addCase(buscarPorArtista.rejected, (state, action) => {
        state.erro = action.error.message || 'Erro ao buscar músicas por artista';
        state.carregando = false;
      })
      
      // Buscar por filtro
      .addCase(buscarPorFiltro.pending, (state) => {
        state.carregando = true;
        state.erro = null;
      })
      .addCase(buscarPorFiltro.fulfilled, (state, action) => {
        state.filtradas = action.payload;
        state.carregando = false;
      })
      .addCase(buscarPorFiltro.rejected, (state, action) => {
        state.erro = action.error.message || 'Erro ao buscar músicas por filtro';
        state.carregando = false;
      });
  }
});

export const { limparFiltradas, definirErro } = musicaSlice.actions;
export default musicaSlice.reducer;