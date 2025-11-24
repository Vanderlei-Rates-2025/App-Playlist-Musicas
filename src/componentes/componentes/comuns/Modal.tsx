import React, { useEffect } from 'react'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  children: React.ReactNode
  size?: 'pequeno' | 'medio' | 'grande'
}

/**
 * Componente de modal reutilizável
 */
const Modal: React.FC<ModalProps> = ({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  size = 'medio' 
}) => {
  // Fecha modal com ESC
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEsc)
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('keydown', handleEsc)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const sizeClasses = {
    pequeno: 'modal-conteudo-pequeno',
    medio: 'modal-conteudo-medio',
    grande: 'modal-conteudo-grande'
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className={`modal-conteudo ${sizeClasses[size]}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-cabecalho">
          <h2>{title}</h2>
          <button 
            className="modal-fechar"
            onClick={onClose}
            aria-label="Fechar modal"
          >
            ×
          </button>
        </div>
        <div className="modal-corpo">
          {children}
        </div>
      </div>
    </div>
  )
}

export default Modal