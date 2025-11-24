// Importação de componentes do React Router e Redux
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../store';

// Interface para definir as props do componente de rota privada
interface PrivateRouteProps {
  children: React.ReactNode; // ← Conteúdo a ser renderizado se usuário estiver autenticado
}

// Componente para proteger rotas que requerem autenticação
const PrivateRoute: React.FC<PrivateRouteProps> = ({ children }) => {
  // Obtém o estado de autenticação do Redux
  const { logado } = useSelector((state: RootState) => state.autenticacao);

  // Se usuário não está logado, redireciona para página de login
  if (!logado) {
    return <Navigate to="/login" replace />; // ← Replace substitui a entrada no histórico
  }

  // Se usuário está autenticado, renderiza o conteúdo children
  return <>{children}</>;
};

export default PrivateRoute;

/* Código alternativo comentado - usando Outlet para rotas aninhadas
import { Navigate, Outlet, useLocation } from 'react-router'

export default function PrivateRoute(){
  const location = useLocation()
  const authed = localStorage.getItem('auth') === 'true'
  if(!authed){
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }
  return <Outlet />
}
*/