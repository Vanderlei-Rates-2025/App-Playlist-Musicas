import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../../../store';

// Interface que define as propriedades do componente
// Recebe um elemento JSX como filho (children) que será protegido
interface RotaPrivadaProps {
  children: JSX.Element;
}

// Componente de rota privada que protege conteúdo baseado na autenticação
const RotaPrivada: React.FC<RotaPrivadaProps> = ({ children }) => {
  // Obtém o estado de autenticação do Redux store
  // 'logado' indica se o usuário está autenticado
  const { logado } = useSelector((state: RootState) => state.autenticacao);
  
  // Se o usuário NÃO estiver logado, redireciona para a página de login
  if (!logado) {
    return <Navigate to="/login" />;
  }
  
  // Se o usuário estiver logado, renderiza o conteúdo protegido (children)
  return children;
};

export default RotaPrivada;