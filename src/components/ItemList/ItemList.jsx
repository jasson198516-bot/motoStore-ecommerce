import { Row, Col } from 'react-bootstrap'
import Item from '../Item/Item'

// Recibe un array de productos y los renderiza en una cuadrícula
const ItemList = ({ productos }) => {
  // Si no hay productos, mostramos mensaje
  if (productos.length === 0) {
    return (
      <div className="text-center py-5 text-muted">
        <i className="fas fa-box-open fs-1 mb-3"></i>
        <p>No hay productos disponibles en esta categoría.</p>
      </div>
    )
  }

  return (
    <Row className="g-4">
      {productos.map((producto, index) => (
        <Col key={producto.id} xs={12} sm={6} md={4} lg={3}>
          <div 
            className="animate-slide-up"
            style={{ animationDelay: `${index * 0.05}ms`, animationFillMode: 'backwards' }}
          >
          {/* Cada producto se renderiza con el componente Item */}
            <Item producto={producto} />
          </div>
        </Col>
      ))}
    </Row>
  )
}

export default ItemList