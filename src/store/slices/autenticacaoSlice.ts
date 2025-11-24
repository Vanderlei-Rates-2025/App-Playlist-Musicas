import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Usuario, EstadoAutenticacao } from '@/tipos/usuario';
import { salvarNoSessionStorage, obterDoSessionStorage } from '@/servicos/localStorage';

const estadoInicial: EstadoAutenticacao = {
  usuario: obterDoSessionStorage('usuario'),
  logado: !!obterDoSessionStorage('usuario'),
  carregando: false,
  erro: null
};

const autenticacaoSlice = createSlice({
  name: 'autenticacao',
  initialState: estadoInicial,
  reducers: {
    iniciarLogin: (state) => {
      state.carregando = true;
      state.erro = null;
    },
    loginSucesso: (state, action: PayloadAction<Usuario>) => {
      state.usuario = action.payload;
      state.logado = true;
      state.carregando = false;
      state.erro = null;
      salvarNoSessionStorage('usuario', action.payload);
      salvarNoSessionStorage('ultimoLogin', new Date().toISOString());
    },
    loginFalha: (state, action: PayloadAction<string>) => {
      state.usuario = null;
      state.logado = false;
      state.carregando = false;
      state.erro = action.payload;
    },
    logout: (state) => {
      state.usuario = null;
      state.logado = false;
      sessionStorage.removeItem('usuario');
    }
  }
});

export const { iniciarLogin, loginSucesso, loginFalha, logout } = autenticacaoSlice.actions;
export default autenticacaoSlice.reducer;