# LEVEL-UP GAMER - Frontend

Sistema de gestión para tienda de videojuegos desarrollado con React + Vite siguiendo **Atomic Design**.

## 🎮 Descripción

Frontend de la tienda LEVEL-UP GAMER que permite gestionar videojuegos, pedidos y usuarios con autenticación y control de acceso basado en roles (ADMIN, VENDEDOR, CLIENTE).

## 🏗️ Arquitectura

Este proyecto implementa el patrón **Atomic Design** para máxima reusabilidad y mantenibilidad:

- **Átomos** (7 componentes): Button, Input, Label, Badge, Loader, Select, Textarea
- **Moléculas** (6 componentes): FormField, GameCard, SearchBar, StatCard, DashboardCard, Modal
- **Organismos** (5 componentes): LoginForm, GameForm, GameGrid, OrderForm, UserForm
- **Páginas** (8): Login, Dashboard, Store, GameList, OrderList, CreateOrder, UserManagement, Reports

📖 **Ver documentación completa:** [ARQUITECTURA_ATOMIC_DESIGN.md](./ARQUITECTURA_ATOMIC_DESIGN.md)

## 🚀 Características

- **Autenticación JWT**: Sistema seguro de inicio de sesión
- **Control de Acceso por Roles**: 
  - ADMIN: Acceso completo al sistema
  - VENDEDOR: Gestión de pedidos y visualización de reportes
  - CLIENTE: Compra de videojuegos y consulta de pedidos
- **Gestión de Videojuegos**: CRUD completo con validaciones robustas (solo ADMIN)
- **Gestión de Pedidos**: Creación y seguimiento con cálculo automático de totales
- **Reportes**: Estadísticas de ventas y productos más vendidos
- **Tienda**: Catálogo de videojuegos con búsqueda y filtros por categoría
- **Componentes Documentados**: Todos con PropTypes y JSDoc
- **Validaciones Completas**: Email, passwords, stock, cantidades, etc.

## 📋 Requisitos Previos

- Node.js (v16 o superior)
- npm o yarn
- Backend de LEVEL-UP GAMER corriendo en `http://localhost:8080`

## 🔧 Instalación

1. Clonar el repositorio o navegar a la carpeta del proyecto

2. Instalar dependencias:
```bash
npm install
```

3. Configurar variables de entorno (opcional):
Crear archivo `.env` en la raíz:
```env
VITE_API_URL=http://localhost:8080/api
```

## 🏃‍♂️ Ejecución

### Modo Desarrollo
```bash
npm run dev
```
La aplicación estará disponible en `http://localhost:5173`

### Build de Producción
```bash
npm run build
```

### Preview de Producción
```bash
npm run preview
```

## 🧪 Testing

### Ejecutar todos los tests
```bash
npm test
```

### Tests en modo watch
```bash
npm run test:watch
```

### Coverage
```bash
npm run test:coverage
```

## 📁 Estructura del Proyecto

```
front_examen/
├── src/
│   ├── components/          # Componentes reutilizables
│   │   ├── Navbar.jsx
│   │   ├── ProtectedRoute.jsx
│   │   └── RoleGuard.jsx
│   ├── context/            # Contextos de React
│   │   └── AuthContext.jsx
│   ├── pages/              # Páginas principales
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Store.jsx
│   │   ├── GameList.jsx
│   │   ├── OrderList.jsx
│   │   ├── CreateOrder.jsx
│   │   ├── UserManagement.jsx
│   │   └── Reports.jsx
│   ├── services/           # Servicios API
│   │   ├── api.js
│   │   ├── authService.js
│   │   ├── gameService.js
│   │   ├── orderService.js
│   │   └── userService.js
│   ├── styles/             # Estilos CSS
│   ├── utils/              # Utilidades
│   │   ├── constants.js
│   │   └── roleValidator.js
│   ├── App.jsx
│   └── main.jsx
├── __tests__/              # Tests
├── index.html
├── package.json
├── vite.config.js
└── jest.config.cjs
```

## 👥 Roles y Permisos

### ADMIN
- ✅ Gestión completa de videojuegos (crear, editar, eliminar)
- ✅ Gestión completa de usuarios
- ✅ Gestión de pedidos
- ✅ Visualización de reportes
- ✅ Acceso a todas las funcionalidades

### VENDEDOR
- ✅ Visualización de videojuegos
- ✅ Gestión de pedidos (cambiar estados)
- ✅ Visualización de reportes
- ✅ Crear pedidos
- ❌ Gestión de usuarios
- ❌ Gestión de videojuegos

### CLIENTE
- ✅ Visualización de videojuegos en la tienda
- ✅ Crear pedidos
- ✅ Consultar sus propios pedidos
- ❌ Gestión de usuarios
- ❌ Gestión de videojuegos
- ❌ Visualización de reportes

## 🔑 Usuarios de Prueba

Consultar con el backend para obtener usuarios de prueba.

Ejemplo:
- **Admin**: admin / admin123
- **Vendedor**: vendedor / vendedor123
- **Cliente**: cliente / cliente123

## 🌐 Endpoints del Backend

El frontend consume los siguientes endpoints:

- `POST /api/auth/login` - Autenticación
- `POST /api/auth/validate` - Validación de token
- `GET /api/videojuegos` - Listar videojuegos
- `POST /api/videojuegos` - Crear videojuego
- `PUT /api/videojuegos/{id}` - Actualizar videojuego
- `DELETE /api/videojuegos/{id}` - Eliminar videojuego
- `GET /api/pedidos` - Listar pedidos
- `POST /api/pedidos` - Crear pedido
- `PUT /api/pedidos/{id}/estado` - Actualizar estado de pedido
- `GET /api/usuarios` - Listar usuarios
- `POST /api/usuarios` - Crear usuario

## 🎨 Tecnologías Utilizadas

- **React 18**: Librería de UI
- **React Router DOM 6**: Enrutamiento
- **Axios**: Cliente HTTP
- **Vite**: Bundler y dev server
- **Jest**: Testing framework
- **React Testing Library**: Testing de componentes

## 📦 Dependencias Principales

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.20.0",
  "axios": "^1.6.2"
}
```

## 🐛 Solución de Problemas

### Error de conexión con el backend
- Verificar que el backend esté corriendo en `http://localhost:8080`
- Revisar la configuración de CORS en el backend
- Verificar la variable `VITE_API_URL` en `.env`

### Problemas de autenticación
- Limpiar localStorage: `localStorage.clear()`
- Verificar que el token sea válido
- Asegurarse de que el backend esté generando tokens correctamente

### Error 401 (No autorizado)
- El token ha expirado, iniciar sesión nuevamente
- Verificar que el usuario tenga los permisos necesarios

## 📝 Notas Importantes

- El sistema utiliza localStorage para almacenar el token JWT
- Las rutas están protegidas por rol usando el componente `RoleGuard`
- Todas las peticiones HTTP incluyen automáticamente el token de autenticación
- El sistema redirige automáticamente al login si el token es inválido

## 🤝 Contribución

Este es un proyecto académico para la evaluación parcial 3.

## 📄 Licencia

Proyecto académico - LEVEL-UP GAMER

## 👨‍💻 Autor

Desarrollado como parte de la evaluación DSY1104
