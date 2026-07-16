import { useState } from 'react'
import { Button, Alert } from 'react-bootstrap'
import { useCart } from '../../context/CartContext'

// Botón que agrega productos al carrito
const AddItemButton = ({ producto, cantidad }) => {
  const { addItem } = useCart() // Función del contexto para agregar
  const [mostrarMensaje, setMostrarMensaje] = useState(false)

  const handleAgregar = () => {
    addItem(producto, cantidad) // Agregamos al carrito

    // Mostramos mensaje de confirmación por 2 segundos
    setMostrarMensaje(true)
    setTimeout(() => setMostrarMensaje(false), 2000)
  }

  return (
    <div className="d-inline-block">
      <Button          
        onClick={handleAgregar}
        className="btn-moto px-4 "
      >
        <i className="fas fa-cart-plus me-2"></i>
        Agregar al Carrito
      </Button>

      {/* Mensaje de confirmación */}
      {mostrarMensaje && (
        <Alert variant="success" className="mt-2 py-2 px-3 animate-fade-in">
          <i className="fas fa-check-circle me-2"></i>
          ¡Agregado al carrito!
        </Alert>
      )}
    </div>
  )
}

export default AddItemButton