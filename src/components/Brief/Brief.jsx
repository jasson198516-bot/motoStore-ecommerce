import { Table, Button, Badge } from 'react-bootstrap'
import { useCart } from '../../context/CartContext'

// Resumen la compra - tabla productos del carrito
const Brief = () => {
  const { cart, removeItem, totalPrice } = useCart()

  // Formatear precio
  const formatearPrecio = (precio) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(precio)
  }

  // Si el carrito está vacío
  if (cart.length === 0) {
    return (
      <div className="text-center py-5 text-muted">
        <i className="fas fa-shopping-cart fs-1 mb-3"></i>
        <p>Tu carrito está vacío.</p>
      </div>
    )
  }

  return (
    <div>
      <Table responsive hover className="align-middle animate-fade-in">
        <thead className="table-dark">
          <tr>
            <th>Producto</th>
            <th>Precio Unit.</th>
            <th>Cantidad</th>
            <th>Subtotal</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {cart.map(item => (
            <tr key={item.id}>
              <td>
                <div className="d-flex align-items-center">
                  <img 
                    src={item.imagen} 
                    alt={item.nombre}
                    style={{ width: '30px', height: '30px', objectFit: 'cover' }}
                    className="rounded me-3"
                  />
                  <span className="fw-bold">{item.nombre}</span>
                </div>
              </td>
              <td>{formatearPrecio(item.precio)}</td>
              <td>
                <Badge bg="secondary">{item.cantidad}</Badge>
              </td>
              <td className="fw-bold">
                {formatearPrecio(item.precio * item.cantidad)}
              </td>
              <td>
                <Button 
                  variant="outline-danger" 
                  size="sm"
                  onClick={() => removeItem(item.id)}
                >
                  <i className="fas fa-trash"></i>
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot className="table-dark">
          <tr>
            <td colSpan="3" className="text-end fw-bold">TOTAL:</td>
            <td colSpan="2" className="fw-bold fs-5">
              {formatearPrecio(totalPrice())}
            </td>
          </tr>
        </tfoot>
      </Table>
    </div>
  )
}

export default Brief