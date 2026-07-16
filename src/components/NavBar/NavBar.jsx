import { Navbar, Nav, Container } from 'react-bootstrap'
import { Link, useLocation } from 'react-router-dom'
import CartWidget from '../CartWidget/CartWidget'
import { obtenerCategorias } from '../../data/products'

// Barra de navegación principal
const NavBar = () => {
  const ubicacion = useLocation()
  const categorias = obtenerCategorias()

  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="shadow-sm" sticky="top">
      <Container>
        {/* Logo / Nombre de la tienda */}
        <Navbar.Brand as={Link} to="/" className="fw-bold">
          <i className="fas fa-motorcycle me-2 text-danger"></i>
          MotoStore
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="menu-principal" />

        <Navbar.Collapse id="menu-principal">
          <Nav className="me-auto">
            {/* Link a la página principal */}
            <Nav.Link 
              as={Link} 
              to="/" 
              active={ubicacion.pathname === '/'}
            >
              <i className="fas fa-home me-1"></i>
              Inicio
            </Nav.Link>

            {/* Categorías como links individuales */}
            {categorias.map(cat => (
              <Nav.Link
                key={cat}
                as={Link}
                to={`/category/${cat}`}
                active={ubicacion.pathname === `/category/${cat}`}
                className="text-capitalize"
              >
                {cat}
              </Nav.Link>
            ))}
          </Nav>

          {/* Widget del carrito (ícono + contador) */}
          <CartWidget />
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default NavBar