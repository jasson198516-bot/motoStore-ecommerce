import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import NavBar from './components/NavBar/NavBar'
import ItemListContainer from './components/ItemListContainer/ItemListContainer'
import ItemDetailContainer from './components/ItemDetailContainer/ItemDetailContainer'
import Checkout from './components/Checkout/Checkout'
import { Container } from 'react-bootstrap'

// Componente principal define las rutas de la aplicación
function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <NavBar />
        <main style={{ minHeight: 'calc(100vh - 120px)', paddingTop: '20px' }}>
          <Container fluid="lg" className="py-4">
            <Routes>
              {/* Ruta principal - muestra los productos */}
              <Route path="/" element={<ItemListContainer greeting="¡Bienvenido a MotoStore!" />} />

              {/* Ruta por categoría - filtra productos */}
              <Route path="/category/:categoryId" element={<ItemListContainer />} />

              {/* Ruta de detalle - muestra producto específico */}
              <Route path="/item/:id" element={<ItemDetailContainer />} />

              {/* Ruta del carrito - muestra checkout */}
              <Route path="/cart" element={<Checkout />} />

              {/* Ruta 404 - redirige inicio si no encuentra la página */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Container>
        </main>
      </BrowserRouter>
    </CartProvider>
  )
}

export default App