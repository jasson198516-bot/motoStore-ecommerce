# MotoStore 🏍️

E-commerce de repuestos y accesorios para motocicletas, desarrollado con React. Permite explorar un catálogo de productos, filtrar por categoría, ver el detalle de cada producto y gestionar un carrito de compras completo.

## Demo

![MotoStore Screenshot](./screenshot.png)

## Características

- Catálogo de productos con filtro por categoría
- Vista de detalle individual por producto (ruta dinámica)
- Carrito de compras global con persistencia en `localStorage`
- Selector de cantidad con validación de stock disponible
- Flujo de checkout con resumen de compra y confirmación
- Animaciones de entrada (fade-in / slide-up) en catálogo, detalle y checkout
- Diseño responsive con React-Bootstrap

## Tecnologías

- [React](https://react.dev/) 18
- [Vite](https://vite.dev/) — bundler y entorno de desarrollo
- [React Router DOM](https://reactrouter.com/) — enrutamiento
- [React-Bootstrap](https://react-bootstrap.github.io/) — componentes UI
- [Font Awesome](https://fontawesome.com/) — iconografía
- Context API — manejo de estado global del carrito

## Instalación

Clona el repositorio e instala las dependencias:

```bash
https://github.com/jasson198516-bot/motoStore-ecommerce
cd motostore
npm install
```

## Uso

Levantar el servidor de desarrollo:

```bash
npm run dev
```

La app quedará disponible en `http://localhost:5173` (o el puerto que indique la terminal).

Generar el build de producción:

```bash
npm run build
```

Previsualizar el build de producción localmente:

```bash
npm run preview
```

## Estructura del proyecto

```
src/
├── components/
│   ├── AddItemButton/
│   ├── Brief/
│   ├── CartWidget/
│   ├── Checkout/
│   ├── Item/
│   ├── ItemDetail/
│   ├── ItemDetailContainer/
│   ├── ItemList/
│   ├── ItemListContainer/
│   ├── ItemQuantitySelector/
│   └── NavBar/
├── context/
│   └── CartContext.jsx
├── data/
│   └── products.js
├── App.jsx
├── main.jsx
├── global.css
└── index.css
```

## Rutas

| Ruta | Descripción |
|---|---|
| `/` | Catálogo completo de productos |
| `/category/:categoryId` | Catálogo filtrado por categoría |
| `/item/:id` | Detalle de un producto específico |
| `/cart` | Checkout / resumen de compra |

## Autor

Jasson Mujica 

## Licencia

Este proyecto es de uso educativo.