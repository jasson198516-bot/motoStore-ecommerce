import { useState } from 'react'
import { Card, Button, Modal } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import Brief from '../Brief/Brief'
import { useCart } from '../../context/CartContext'

// Página final de compra
const Checkout = () => {
  const { cart, clearCart, totalQuantity, totalPrice } = useCart()
  const [mostrarModal, setMostrarModal] = useState(false) // Modal de éxito
  const navegar = useNavigate()

  const cantidadTotal = totalQuantity()
  const precioTotal = totalPrice()

  // Formatear precio
  const formatearPrecio = (precio) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(precio)
  }

  // Finalizar la compra
  const finalizarCompra = () => {
    setMostrarModal(true) // Mostramos modal de éxito
  }

  // Cerrar modal y limpiar carrito
  const cerrarModal = () => {
    setMostrarModal(false)
    clearCart() // Vaciamos el carrito
    navegar('/') // Vamos al inicio
  }

  // Si no hay productos en el carrito
  if (cantidadTotal === 0) {
    return (
      <div className="text-center py-5">
        <i className="fas fa-shopping-cart fs-1 text-muted mb-3"></i>
        <h3>Tu carrito está vacío</h3>
        <p className="text-muted">Agrega productos para continuar con tu compra.</p>
        <Button as={Link} to="/" variant="danger">
          <i className="fas fa-arrow-left me-2"></i>
          Ver Productos
        </Button>
      </div>
    )
  }

  return (
    <div>
      <h2 className="mb-4">
        <i className="fas fa-shopping-cart me-2"></i>
        Finalizar Compra
      </h2>

      {/* Resumen de productos */}
      <Card className="shadow-sm mb-4">
        <Card.Body>
          <Brief />
        </Card.Body>
      </Card>

      {/* Totales y botón de compra */}
      <Card className="shadow-sm">
        <Card.Body className="d-flex justify-content-between align-items-center">
          <div>
            <p className="mb-1">
              Productos: <strong>{cantidadTotal}</strong>
            </p>
            <h4 className="text-danger mb-0">
              Total: {formatearPrecio(precioTotal)}
            </h4>
          </div>

          <Button            
            size="lg"
            className="btn-moto px-4"
            onClick={finalizarCompra}
          >
            <i className="fas fa-check-circle me-2"></i>
            Finalizar Compra
          </Button>
        </Card.Body>
      </Card>

      {/* Modal de compra exitosa */}
      <Modal show={mostrarModal} onHide={cerrarModal} centered>
        <Modal.Header className="bg-success text-white">
          <Modal.Title>
            <i className="fas fa-check-circle me-2"></i>
            ¡Compra Exitosa!
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="text-center py-4 animate-fade-in">
          <i className="fas fa-motorcycle fs-1 text-success mb-3"></i>
          <h4>¡Gracias por tu compra!</h4>
          <p className="text-muted">
            Tu pedido ha sido procesado correctamente.
            <br />
            Total pagado: <strong>{formatearPrecio(precioTotal)}</strong>
          </p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="success" onClick={cerrarModal}>
            Aceptar
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  )
}

export default Checkout