import { Badge } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'

// Widget carrito - muestra ícono y cantidad de productos
const CartWidget = () => {
  const { totalQuantity } = useCart()
  const cantidad = totalQuantity()

  return (
    <Link to="/cart" className="text-decoration-none position-relative">
      <div className="d-flex align-items-center text-white">
        {/* Ícono del carrito de Font Awesome */}
        <i className="fas fa-shopping-cart fs-4"></i>

        {/* Badge la cantidad solo muestra si hay productos */}
        {cantidad > 0 && (
          <Badge 
            bg="danger" 
            className="ms-2"
            style={{ fontSize: '0.85rem' }}
          >
            {cantidad}
          </Badge>
        )}
      </div>
    </Link>
  )
}

export default CartWidget