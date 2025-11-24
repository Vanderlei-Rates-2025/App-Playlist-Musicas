import React from 'react'
import { Musica } from '@/tipos'

interface MusicasPopularesProps {
  musicas: Musica[]
}

/**
 * Componente para exibir grid de músicas populares
 */
const MusicasPopulares: React.FC<MusicasPopularesProps> = ({ musicas }) => {
  if (musicas.length === 0) {
    return (
      <div className="sem-resultados">
        <p>Nenhuma música popular disponível no momento.</p>
      </div>
    )
  }

  return (
    <div className="grade-musicas">
      {musicas.map((musica) => (
        <div key={musica.id} className="card-musica">
          <div className="card-musica-cabecalho">
            <h3>{musica.nome}</h3>
            {musica.popularidade && (
              <span className="badge-popularidade">
                🔥 {musica.popularidade}
              </span>
            )}
          </div>
          
          <div className="card-musica-corpo">
            <p className="artista">
              <strong>🎤 Artista:</strong> {musica.artista}
            </p>
            <p className="genero">
              <strong>🎵 Gênero:</strong> {musica.genero}
            </p>
            <p className="ano">
              <strong>📅 Ano:</strong> {musica.ano}
            </p>
          </div>
          
          <div className="card-musica-acoes">
            <button className="botao-adicionar">
              ➕ Adicionar
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default MusicasPopulares