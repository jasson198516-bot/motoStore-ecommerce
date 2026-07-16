import { useState } from 'react'
import { Card, Row, Col, Badge, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import ItemQuantitySelector from '../ItemQuantitySelector/ItemQuantitySelector'
import AddItemButton from '../AddItemButton/AddItemButton'

// Vista detallada del producto
const ItemDetail = ({ producto }) => {
  const { id, nombre, precio, imagen, descripcion, categoria, stock, rating } = producto
  const [cantidad, setCantidad] = useState(1) // Cantidad seleccionada por el usuario

  // Formatear precio
  const precioFormateado = new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0
  }).format(precio)

  return (
    <Card className="shadow border-0 animate-slide-up">
      <Row className="g-0">
        {/* Imagen grande producto */}
        <Col md={5}>
          <div style={{ height: '530px', overflow: 'hidden' }}>
            <Card.Img 
              src={imagen} 
              alt={nombre}
              style={{ height: '100%', objectFit: 'cover' }}
            />
          </div>
        </Col>

        {/* Información del producto */}
        <Col md={7}>
          <Card.Body className="p-4">
            <Badge bg="secondary" className="mb-2 text-capitalize">{categoria}</Badge>

            <h2 className="fw-bold mb-3">{nombre}</h2>

            {/* Rating */}
            <div className="mb-3">
              <span className="text-warning fs-5">
                {'★'.repeat(Math.floor(rating.rate))}
                {'☆'.repeat(5 - Math.floor(rating.rate))}
              </span>
              <span className="text-muted ms-2">
                {rating.rate} ({rating.count} reviews)
              </span>
            </div>

            {/* Precio */}
            <h3 className="text-danger fw-bold mb-3">{precioFormateado}</h3>

            {/* Descripción */}
            <p className="text-muted mb-4">{descripcion}</p>

            {/* Stock disponible */}
            <p className="mb-3">
              <i className="fas fa-box me-2 text-success"></i>
              Stock disponible: <strong>{stock} unidades</strong>
            </p>

            {/* Selector cantidad */}
            <div className="mb-3">
              <label className="fw-bold mb-2 d-block">Cantidad:</label>
              <ItemQuantitySelector 
                cantidad={cantidad} 
                setCantidad={setCantidad} 
                stock={stock} 
              />
            </div>

            {/* Botón agregar carrito */}
            <AddItemButton producto={producto} cantidad={cantidad} />

            {/* Botón volver */}
            <Button 
              as={Link} 
              to="/" 
              variant="outline-secondary" 
              className="ms-2"
            >
              <i className="fas fa-arrow-left me-2"></i>
              Seguir Comprando
            </Button>
          </Card.Body>
        </Col>
      </Row>
    </Card>
  )
}

export default ItemDetail