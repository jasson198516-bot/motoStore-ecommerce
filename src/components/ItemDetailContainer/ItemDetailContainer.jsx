import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Spinner, Alert, Button } from 'react-bootstrap'
import ItemDetail from '../ItemDetail/ItemDetail'
import { obtenerProductoPorId } from '../../data/products'

// Contenedor que busca un producto por ID y lo muestra
const ItemDetailContainer = () => {
  const [producto, setProducto] = useState(null)    // Producto encontrado
  const [cargando, setCargando] = useState(true)    // Estado de carga
  const [error, setError] = useState(null)          // Error si no existe

  const { id } = useParams()      // Obtiene el ID de la URL
  const navegar = useNavigate()   // Para redirigir si hay error

  useEffect(() => {
    setCargando(true)
    setError(null)

    // Llamamos a la API mockeada con el ID
    obtenerProductoPorId(id)
      .then(data => {
        setProducto(data)
        setCargando(false)
      })
      .catch(err => {
        setError('Producto no encontrado')
        setCargando(false)
      })
  }, [id]) // Se ejecuta cuando cambia el ID

  if (cargando) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" variant="danger" />
        <p className="mt-3 text-muted">Cargando detalle...</p>
      </div>
    )
  }

  if (error) {
    return (
      <Alert variant="danger" className="mt-4 text-center">
        <i className="fas fa-exclamation-circle me-2 fs-4"></i>
        <p className="mb-3">{error}</p>
        <Button variant="danger" onClick={() => navegar('/')}>
          <i className="fas fa-arrow-left me-2"></i>
          Volver al Inicio
        </Button>
      </Alert>
    )
  }

  // Pasamos el producto al componente de detalle
  return <ItemDetail producto={producto} />
}

export default ItemDetailContainer