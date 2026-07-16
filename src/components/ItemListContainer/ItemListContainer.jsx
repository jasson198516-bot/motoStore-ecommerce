import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { Spinner, Alert } from 'react-bootstrap'
import ItemList from '../ItemList/ItemList'
import { obtenerProductos, obtenerProductosPorCategoria } from '../../data/products'

// Contenedor que maneja la carga de productos
const ItemListContainer = ({ greeting = "Nuestros Productos" }) => {
  const [productos, setProductos] = useState([])      // Lista de productos
  const [cargando, setCargando] = useState(true)      // Estado de carga
  const [error, setError] = useState(null)            // Mensaje de error

  const { categoryId } = useParams() // Obtiene el ID de categoría de la URL

  useEffect(() => {
    setCargando(true)
    setError(null)

    // Decidimos qué función usar según si hay categoría en la URL
    const promesa = categoryId 
      ? obtenerProductosPorCategoria(categoryId)  // Filtrar por categoría
      : obtenerProductos()                         // Traer todos

    promesa
      .then(data => {
        setProductos(data)
        setCargando(false)
      })
      .catch(err => {
        setError('Error al cargar los productos')
        setCargando(false)
      })
  }, [categoryId]) // Se ejecuta cuando cambia la categoría

  // Mostramos spinner mientras carga
  if (cargando) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" variant="danger" />
        <p className="mt-3 text-muted">Cargando productos...</p>
      </div>
    )
  }

  // Mostramos error si falló
  if (error) {
    return (
      <Alert variant="danger" className="mt-4">
        <i className="fas fa-exclamation-circle me-2"></i>
        {error}
      </Alert>
    )
  }

  return (
    <div>
      {/* Título de bienvenida o categoría */}
      <h2 className="text-center mb-4">
        {categoryId ? `Categoría: ${categoryId}` : greeting}
      </h2>

      {/* Componente que renderiza la lista de productos */}
      <ItemList productos={productos} />
    </div>
  )
}

export default ItemListContainer