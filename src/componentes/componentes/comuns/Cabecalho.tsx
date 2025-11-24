import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { logout } from '@/store/slices/autenticacaoSlice'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import type { RootState } from '@/store'

/**
 * Componente de cabeçalho com navegação e informações do usuário
 */
const Cabecalho: React.FC = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { logado: estaAutenticado, usuario } = useAppSelector((state: RootState) => state.autenticacao)

  /**
   * Realiza logout do usuário
   */
  const handleLogout = (): void => {
    dispatch(logout())
    sessionStorage.removeItem('usuario')
    sessionStorage.removeItem('ultimoLogin')
    sessionStorage.removeItem('ultimaPlaylistAcessada')
    navigate('/login')
  }

  // Não renderiza se não estiver autenticado
  if (!estaAutenticado) {
    return null
  }

  return (
    <header className="cabecalho">
      <nav className="navegacao">
        <div className="logo">
          <h2>🎵 App Playlist</h2>
        </div>
        
        <ul className="links-navegacao">
          <li>
            <Link to="/inicio">Início</Link>
          </li>
          <li>
            <Link to="/musicas">Músicas</Link>
          </li>
          <li>
            <Link to="/playlists">Minhas Playlists</Link>
          </li>
        </ul>

        <div className="usuario-info">
          <span>Olá, {usuario?.nome}</span>
          <button 
            className="botao-sair" 
            onClick={handleLogout}
            aria-label="Sair do sistema"
          >
            Sair
          </button>
        </div>
      </nav>
    </header>
  )
}

export default Cabecalho