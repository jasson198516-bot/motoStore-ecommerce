import { Card, Badge, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'

// Tarjeta individual producto
const Item = ({ producto }) => {
  const { id, nombre, precio, imagen, categoria, rating } = producto

  // Formatear precio pesos colombianos
  const precioFormateado = new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0
  }).format(precio)

  return (
    <Card className="h-100 shadow-sm border-0" style={{ transition: 'transform 0.2s' }}>
      {/* Imagen del producto */}
      <div style={{ height: '300px', overflow: 'hidden' }}>
        <Card.Img 
          variant="top" 
          src={imagen} 
          alt={nombre}
          style={{ height: '100%', objectFit: 'cover' }}
        />
      </div>

      <Card.Body className="d-flex flex-column">
        {/* Categoría como badge */}
        <Badge bg="secondary" className="mb-2 text-capitalize align-self-start">
          {categoria}
        </Badge>

        {/* Nombre del producto */}
        <Card.Title className="fs-6 fw-bold" style={{ minHeight: '48px' }}>
          {nombre}
        </Card.Title>

        {/* Rating con estrellas */}
        <div className="mb-2">
          <span className="text-warning">
            {'★'.repeat(Math.floor(rating.rate))}
            {'☆'.repeat(5 - Math.floor(rating.rate))}
          </span>
          <small className="text-muted ms-1">
            ({rating.rate}) · {rating.count} reviews
          </small>
        </div>

        {/* Precio */}
        <Card.Text className="fw-bold text-danger fs-5 mt-auto">
          {precioFormateado}
        </Card.Text>

        {/* Botón para ver detalle */}
        <Button 
          as={Link} 
          to={`/item/${id}`}
          variant="outline-danger" 
          className="w-100 mt-2"
        >
          <i className="fas fa-eye me-2"></i>
          Ver Detalle
        </Button>
      </Card.Body>
    </Card>
  )
}

export default Item