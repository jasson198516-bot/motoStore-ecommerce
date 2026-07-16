import { Button, ButtonGroup, Form } from 'react-bootstrap'

// Selector de cantidad con botones + y -
const ItemQuantitySelector = ({ cantidad, setCantidad, stock }) => {

  // Disminuir cantidad (mínimo 1)
  const disminuir = () => {
    if (cantidad > 1) {
      setCantidad(cantidad - 1)
    }
  }

  // Aumentar cantidad (máximo el stock disponible)
  const aumentar = () => {
    if (cantidad < stock) {
      setCantidad(cantidad + 1)
    }
  }

  // Cambiar directamente por el input
  const cambiarManual = (e) => {
    const valor = parseInt(e.target.value)
    if (valor >= 1 && valor <= stock) {
      setCantidad(valor)
    }
  }

  return (
    <ButtonGroup>
      {/* Botón menos */}
      <Button 
        variant="outline-danger" 
        onClick={disminuir}
        disabled={cantidad <= 1}
      >
        <i className="fas fa-minus"></i>
      </Button>

      {/* Input numérico */}
      <Form.Control 
        type="number" 
        value={cantidad} 
        onChange={cambiarManual}
        min={1} 
        max={stock}
        className="text-center"
        style={{ width: '60px' }}
      />

      {/* Botón más */}
      <Button 
        variant="outline-success" 
        onClick={aumentar}
        disabled={cantidad >= stock}
      >
        <i className="fas fa-plus"></i>
      </Button>
    </ButtonGroup>
  )
}

export default ItemQuantitySelector