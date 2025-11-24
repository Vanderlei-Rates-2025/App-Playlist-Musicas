import React from 'react'

interface CarregandoProps {
  texto?: string
}

/**
 * Componente de loading para feedback visual
 */
const Carregando: React.FC<CarregandoProps> = ({ texto = 'Carregando...' }) => {
  return (
    <div className="container-carregando">
      <div className="spinner"></div>
      <p>{texto}</p>
    </div>
  )
}

export default Carregando