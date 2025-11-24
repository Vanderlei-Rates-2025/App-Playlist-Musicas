// Importação de hooks do React, React Router e Redux
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loginSucesso, loginFalha } from '../store/slices/autenticacaoSlice';
import { REGEX_EMAIL, CREDENCIAIS_ESTATICAS } from '../utils/constantes';
import { salvarNoSessionStorage } from '../servicos/localStorage';

// Componente de página de login
const Login = () => {
  // Estados para os campos do formulário
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  // Estado para armazenar erros de validação
  const [erros, setErros] = useState<{email?: string; senha?: string; geral?: string}>({});
  
  // Hooks para navegação e dispatch de actions do Redux
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Função para validar os campos do formulário
  const validarFormulario = () => {
    const novosErros: {email?: string; senha?: string} = {};
    
    // Validação do email usando regex
    if (!email || !REGEX_EMAIL.test(email)) {
      novosErros.email = 'Email inválido';
    }
    
    // Validação da senha (mínimo 6 caracteres)
    if (!senha || senha.length < 6) {
      novosErros.senha = 'A senha deve ter pelo menos 6 caracteres';
    }
    
    // Atualiza estado de erros e retorna se o formulário é válido
    setErros(novosErros);
    return Object.keys(novosErros).length === 0;
  };

  // Função chamada ao submeter o formulário
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // ← Previne comportamento padrão do formulário
    
    // Valida formulário antes de prosseguir
    if (!validarFormulario()) {
      return;
    }
    
    // Verifica credenciais contra as credenciais estáticas
    if (email === CREDENCIAIS_ESTATICAS.email && senha === CREDENCIAIS_ESTATICAS.senha) {
      // Cria objeto usuário para autenticação bem-sucedida
      const usuario = {
        id: '1',
        email,
        nome: 'Usuário Teste'
      };
      
      // Dispara action de login bem-sucedido no Redux
      dispatch(loginSucesso(usuario));
      // Salva timestamp do login no sessionStorage
      salvarNoSessionStorage('ultimoLogin', new Date().toISOString());
      // Redireciona para página inicial
      navigate('/');
    } else {
      // Dispara action de falha no login
      dispatch(loginFalha('Credenciais inválidas'));
      // Define erro geral no estado
      setErros({ geral: 'Credenciais inválidas' });
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Login</h2>
        
        {/* Formulário de login */}
        <form onSubmit={handleSubmit}>
          {/* Exibe erro geral se existir */}
          {erros.geral && <div className="erro-mensagem">{erros.geral}</div>}
          
          {/* Grupo do campo email */}
          <div className="form-grupo">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={erros.email ? 'input-erro' : ''} // ← Aplica classe de erro se houver
            />
            {/* Exibe erro específico do email */}
            {erros.email && <div className="erro-mensagem">{erros.email}</div>}
          </div>
          
          {/* Grupo do campo senha */}
          <div className="form-grupo">
            <label htmlFor="senha">Senha</label>
            <input
              type="password"
              id="senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              className={erros.senha ? 'input-erro' : ''} // ← Aplica classe de erro se houver
            />
            {/* Exibe erro específico da senha */}
            {erros.senha && <div className="erro-mensagem">{erros.senha}</div>}
          </div>
          
          {/* Botão de submit */}
          <button type="submit" className="btn-login">Entrar</button>
        </form>
      </div>
    </div>
  );
};

export default Login;