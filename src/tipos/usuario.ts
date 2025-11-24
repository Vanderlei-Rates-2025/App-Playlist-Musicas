// tipos/usuario.ts - Definições de tipos relacionados a usuários e autenticação

// Interface que representa um usuário do sistema
export interface Usuario {
  id: string;      // ← Identificador único do usuário
  email: string;   // ← Email do usuário (usado para login)
  nome: string;    // ← Nome de exibição do usuário
}

// Interface que representa o estado de autenticação no Redux
export interface EstadoAutenticacao {
  usuario: Usuario | null;  // ← Dados do usuário logado (null se não autenticado)
  logado: boolean;          // ← Flag indicando se o usuário está autenticado
  carregando: boolean;      // ← Flag indicando se está processando autenticação
  erro: string | null;      // ← Mensagem de erro, se houver
}

// Interface para credenciais de login
export interface CredenciaisLogin {
  email: string;  // ← Email para autenticação
  senha: string;  // ← Senha para autenticação
}