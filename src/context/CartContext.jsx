import { createContext, useContext, useState, useEffect } from 'react'

// Creamos el contexto del carrito
const CartContext = createContext()

// Hook personalizado para usar el carrito en cualquier componente
export const useCart = () => useContext(CartContext)

// Proveedor del carrito - app para que todos accedan al carrito
export const CartProvider = ({ children }) => {
  // Estado del carrito - cargar desde localStorage al iniciar
  const [cart, setCart] = useState(() => {
    const guardado = localStorage.getItem('carrito_motostore')
    return guardado ? JSON.parse(guardado) : []
  })

  // Cambia el carrito, lo guardamos en localStorage
  useEffect(() => {
    localStorage.setItem('carrito_motostore', JSON.stringify(cart))
  }, [cart])

  // Agregar producto al carrito
  const addItem = (producto, cantidad) => {
    setCart(prev => {
      // Buscamos el producto ya está en el carrito
      const existe = prev.find(item => item.id === producto.id)

      if (existe) {
        // Si existe, sumamos la cantidad nueva
        return prev.map(item =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + cantidad }
            : item
        )
      }

      // Si no existe, lo agregamos nuevo
      return [...prev, { ...producto, cantidad }]
    })
  }

  // Eliminar producto del carrito
  const removeItem = (idProducto) => {
    setCart(prev => prev.filter(item => item.id !== idProducto))
  }

  // Vaciar el carrito
  const clearCart = () => {
    setCart([])
  }

  // Obtener cantidad total de items en el carrito
  const totalQuantity = () => {
    return cart.reduce((total, item) => total + item.cantidad, 0)
  }

  // Obtener precio total del carrito
  const totalPrice = () => {
    return cart.reduce((total, item) => total + (item.precio * item.cantidad), 0)
  }

  // Verificar un producto en el carrito
  const isInCart = (idProducto) => {
    return cart.some(item => item.id === idProducto)
  }

  // Obtener cantidad de un producto específico en el carrito
  const getItemQuantity = (idProducto) => {
    const item = cart.find(item => item.id === idProducto)
    return item ? item.cantidad : 0
  }

  return (
    <CartContext.Provider value={{
      cart,
      addItem,
      removeItem,
      clearCart,
      totalQuantity,
      totalPrice,
      isInCart,
      getItemQuantity
    }}>
      {children}
    </CartContext.Provider>
  )
}