import React from 'react'
import { Musica } from '@/tipos'
import { useAppSelector } from '@/store/hooks'
import type { RootState } from '@/store'

interface ListaMusicasProps {
  musicas: Musica[]
  modo?: 'busca' | 'playlist'
  onAdicionarPlaylist?: (musica: Musica) => void
  onRemoverPlaylist?: (musicaId: string) => void
  // Comentando propriedade não utilizada
  // playlistId?: string
}

/**
 * Componente para listar músicas em diferentes contextos
 */
const ListaMusicas: React.FC<ListaMusicasProps> = ({ 
  musicas, 
  modo = 'busca',
  onAdicionarPlaylist,
  onRemoverPlaylist
}) => {
  // Removendo variável não utilizada
  // const { usuario } = useAppSelector((state: RootState) => state.autenticacao)

  if (musicas.length === 0) {
    return (
      <div className="sem-musicas">
        <p>Nenhuma música encontrada.</p>
      </div>
    )
  }

  return (
    <div className="lista-musicas">
      {musicas.map((musica) => (
        <div key={musica.id} className="item-musica">
          <div className="musica-info">
            <h4 className="musica-titulo">{musica.nome}</h4>
            <div className="musica-detalhes">
              <span className="artista">🎤 {musica.artista}</span>
              <span className="genero">🎵 {musica.genero}</span>
              <span className="ano">📅 {musica.ano}</span>
            </div>
          </div>
          
          <div className="musica-acoes">
            {modo === 'busca' && onAdicionarPlaylist && (
              <button
                className="botao-acao adicionar"
                onClick={() => onAdicionarPlaylist(musica)}
                title="Adicionar à playlist"
              >
                ➕ Adicionar
              </button>
            )}
            
            {modo === 'playlist' && onRemoverPlaylist && (
              <button
                className="botao-acao remover"
                onClick={() => onRemoverPlaylist(musica.id)}
                title="Remover da playlist"
              >
                🗑️ Remover
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export default ListaMusicas