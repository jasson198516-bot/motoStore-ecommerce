// Lista de productos de repuestos y accesorios para motos - con imágenes reales
const productos = [
  {
    id: 1,
    nombre: 'Casco Integral MT Thunder',
    precio: 450000,
    categoria: 'cascos',
    imagen: 'https://xrpcolombia.com/xrpstore/wp-content/uploads/2023/02/Casco_MT_Thunder_3_SV_Board_Negro_Blanco_mate.jpeg',
    descripcion: 'Casco integral con certificación DOT, visor anti-rayas y sistema de ventilación avanzado.',
    stock: 15
  },
  {
    id: 2,
    nombre: 'Guantes Pro-Biker',
    precio: 85000,
    categoria: 'guantes',
    imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWsvVE0ANmTbB_FI7GDW5hnzgb9xVRC3QUFg&s',
    descripcion: 'Guantes de cuero con protección en nudillos y palma antideslizante.',
    stock: 30
  },
  {
    id: 3,
    nombre: 'Chaqueta Motociclista',
    precio: 320000,
    categoria: 'ropa',
    imagen: 'https://www.alkomprar.com/medias/7700149031981-001-750Wx750H?context=bWFzdGVyfGltYWdlc3wxNzQwNnxpbWFnZS93ZWJwfGFEWmhMMmd4WVM4eE5ETXpNamcwTXprMU1ERXhNQzgzTnpBd01UUTVNRE14T1RneFh6QXdNVjgzTlRCWGVEYzFNRWd8OGI4MTY0ZWQxMjEyYmIzODUzODBhNWI5ZjE1MDc2Y2UyY2EwYWI0NzJjZDQ1ODMxZjA4OTcyNjQ5Y2E1MmE1Mg',
    descripcion: 'Chaqueta impermeable con protecciones CE en hombros y codos.',
    stock: 12
  },
  {
    id: 4,
    nombre: 'Botas Racing Alpinestars',
    precio: 580000,
    categoria: 'calzado',
    imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIZA67-E27bGlMFllbYIAh7vsghwdqlxPLWA&s',
    descripcion: 'Botas de cuero con protección en tobillo y puntera reforzada.',
    stock: 8
  },
  {
    id: 5,
    nombre: 'Intercomunicador Bluetooth',
    precio: 280000,
    categoria: 'accesorios',
    imagen: 'https://bunny-wp-pullzone-iztlwf6njf.b-cdn.net/wp-content/uploads/Y6X-2x-INTERCOMUNICADOR-HELMET-WIRELESS-EARPHONE-EN-AOLMOTO.jpg',
    descripcion: 'Sistema de comunicación para casco con alcance de 1000 metros.',
    stock: 20
  },
  {
    id: 6,
    nombre: 'Candado Disco de Freno',
    precio: 65000,
    categoria: 'seguridad',
    imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2FePDQJ6CXX_QlH0SaEoiYeBAS8L3_oGqMw&s',
    descripcion: 'Candado de seguridad para disco de freno con alarma sonora de 110dB.',
    stock: 25
  },
  {
    id: 7,
    nombre: 'Kit de Herramientas Moto',
    precio: 120000,
    categoria: 'herramientas',
    imagen: 'https://homesale.com.co/cdn/shop/files/kit-juego-herramientas-85-pzs-maxtools-autos-motos-mt-hmjrng-herramientas-max-tools-873112.jpg?v=1737211327',
    descripcion: 'Set completo de herramientas para mantenimiento de motocicletas.',
    stock: 18
  },
  {
    id: 8,
    nombre: 'Luz LED Exploradora',
    precio: 95000,
    categoria: 'iluminacion',
    imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSkrwoDwcUfjN-5oH6G_tsuImwfIjm6AFO0A&s',
    descripcion: 'Par de luces LED auxiliares de alta potencia para conducción nocturna.',
    stock: 22
  },
  {
    id: 9,
    nombre: 'Maletero Trasero Givi',
    precio: 380000,
    categoria: 'almacenamiento',
    imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeDq2S3qzYagqWZaQ8MydVpxtUSb0Of-sCWg&s',
    descripcion: 'Maletero de 40 litros con soporte universal y cerradura de seguridad.',
    stock: 10
  },
  {
    id: 10,
    nombre: 'Protector de Manos',
    precio: 75000,
    categoria: 'accesorios',
    imagen: 'https://zonabiker.com.co/cdn/shop/files/ProtectorDeManosFirepartsNuclearManubrio7-8Negro.webp?v=1767805765',
    descripcion: 'Handguards de aluminio para proteger manos del viento y golpes.',
    stock: 28
  },
  {
    id: 11,
    nombre: 'Aceite Motul 7100 4T',
    precio: 45000,
    categoria: 'mantenimiento',
    imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOwA5fKPjT8SoKwC-fjJ_G2C-Of2fDwy8AsA&s',
    descripcion: 'Aceite sintético 10W-50 para motores de 4 tiempos de alto rendimiento.',
    stock: 50
  },
  {
    id: 12,
    nombre: 'Filtro de Aire K&N',
    precio: 180000,
    categoria: 'mantenimiento',
    imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdfmNjo3Aam6mJJJgRKc6ZB7k0plU8w4k52A&s',
    descripcion: 'Filtro de aire reutilizable de alto flujo para mejorar rendimiento.',
    stock: 14
  }
]

// Función que genera rating aleatorio y simula datos que vienen de API real
export const generarRating = () => {
  return {
    rate: (Math.random() * 2 + 3).toFixed(1),
    count: Math.floor(Math.random() * 200 + 50)
  }
}

// Simulamos llamada a API con Promise y setTimeout
export const obtenerProductos = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const productosConRating = productos.map(p => ({
        ...p,
        rating: generarRating()
      }))
      resolve(productosConRating)
    }, 1000)
  })
}

// Obtener producto por su ID
export const obtenerProductoPorId = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const producto = productos.find(p => p.id === parseInt(id))
      if (producto) {
        resolve({ ...producto, rating: generarRating() })
      } else {
        reject(new Error('Producto no encontrado'))
      }
    }, 800)
  })
}

// Obtener productos por categoría
export const obtenerProductosPorCategoria = (categoria) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const filtrados = productos
        .filter(p => p.categoria === categoria)
        .map(p => ({ ...p, rating: generarRating() }))
      resolve(filtrados)
    }, 800)
  })
}

// Obtener las categorías disponibles
export const obtenerCategorias = () => {
  const categorias = [...new Set(productos.map(p => p.categoria))]
  return categorias
}

export default productos