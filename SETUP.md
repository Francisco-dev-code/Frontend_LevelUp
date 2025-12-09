# Setup y Configuración - LEVEL-UP GAMER Frontend

## 📋 Pre-requisitos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js**: v16.0.0 o superior
- **npm**: v7.0.0 o superior (viene con Node.js)
- **Git**: Para clonar el repositorio (opcional)
- **Backend**: El backend debe estar corriendo en `http://localhost:8080`

## 🔧 Instalación Paso a Paso

### 1. Preparar el Proyecto

```bash
# Navegar a la carpeta del proyecto
cd front_examen

# Verificar que tienes la versión correcta de Node.js
node --version
# Debe mostrar v16.x.x o superior
```

### 2. Instalar Dependencias

```bash
# Instalar todas las dependencias del proyecto
npm install

# Esto instalará:
# - React y React DOM
# - React Router DOM para navegación
# - Axios para peticiones HTTP
# - Vite como bundler
# - Jest y Testing Library para tests
```

### 3. Configuración del Backend

Asegúrate de que el backend esté configurado y corriendo:

1. El backend debe estar en `http://localhost:8080`
2. CORS debe estar habilitado para `http://localhost:5173`
3. Los endpoints de la API deben estar en `/api/*`

### 4. Variables de Entorno (Opcional)

Crear archivo `.env` en la raíz del proyecto:

```env
VITE_API_URL=http://localhost:8080/api
```

Si no creas este archivo, se usará la URL por defecto.

### 5. Iniciar el Servidor de Desarrollo

```bash
# Iniciar en modo desarrollo
npm run dev

# La aplicación estará disponible en:
# http://localhost:5173
```

### 6. Verificar la Instalación

Abre tu navegador y ve a `http://localhost:5173`. Deberías ver:
- La página de login de LEVEL-UP GAMER
- Un formulario con campos de usuario y contraseña

## 🏃 Comandos Disponibles

### Desarrollo
```bash
# Iniciar servidor de desarrollo con hot-reload
npm run dev
```

### Producción
```bash
# Crear build optimizado para producción
npm run build

# Preview del build de producción
npm run preview
```

### Testing
```bash
# Ejecutar todos los tests
npm test

# Ejecutar tests en modo watch (se re-ejecutan al hacer cambios)
npm run test:watch

# Generar reporte de cobertura
npm run test:coverage
```

### Linting
```bash
# Verificar errores de código
npm run lint
```

## 🔐 Configuración de Autenticación

### Usuarios de Prueba

Antes de usar el sistema, necesitas crear usuarios en el backend. Ejemplos:

**Administrador:**
```json
{
  "usuario": "admin",
  "contrasena": "admin123",
  "rol": "ADMIN",
  "nombre": "Administrador Principal",
  "email": "admin@levelupgamer.com"
}
```

**Vendedor:**
```json
{
  "usuario": "vendedor",
  "contrasena": "vendedor123",
  "rol": "VENDEDOR",
  "nombre": "Vendedor de Tienda",
  "email": "vendedor@levelupgamer.com"
}
```

**Cliente:**
```json
{
  "usuario": "cliente",
  "contrasena": "cliente123",
  "rol": "CLIENTE",
  "nombre": "Cliente VIP",
  "email": "cliente@levelupgamer.com"
}
```

## 🎮 Primer Uso

### 1. Iniciar Sesión

1. Abre `http://localhost:5173`
2. Ingresa las credenciales de un usuario
3. Haz clic en "Iniciar Sesión"

### 2. Explorar el Dashboard

Dependiendo del rol del usuario, verás diferentes opciones:

- **ADMIN**: Todas las opciones disponibles
- **VENDEDOR**: Gestión de pedidos y reportes
- **CLIENTE**: Tienda y mis pedidos

### 3. Probar Funcionalidades

**Como ADMIN:**
1. Ve a "Gestión de Juegos"
2. Crea un nuevo videojuego
3. Ve a "Usuarios" y crea otros usuarios

**Como VENDEDOR:**
1. Ve a "Pedidos"
2. Cambia el estado de un pedido
3. Consulta los "Reportes"

**Como CLIENTE:**
1. Ve a "Tienda"
2. Explora el catálogo
3. Crea un nuevo pedido

## 🔧 Solución de Problemas Comunes

### Error: "Cannot connect to backend"

**Problema**: El frontend no puede conectarse al backend.

**Soluciones**:
```bash
# 1. Verificar que el backend esté corriendo
curl http://localhost:8080/api/health

# 2. Revisar la consola del navegador (F12) para ver el error exacto

# 3. Verificar configuración de CORS en el backend
```

### Error: "npm install" falla

**Problema**: Error al instalar dependencias.

**Soluciones**:
```bash
# 1. Limpiar caché de npm
npm cache clean --force

# 2. Eliminar node_modules y package-lock.json
rm -rf node_modules package-lock.json

# 3. Reinstalar
npm install
```

### Error: "Port 5173 is already in use"

**Problema**: El puerto ya está siendo usado.

**Soluciones**:
```bash
# 1. Cambiar el puerto en vite.config.js
# Editar la propiedad server.port a otro valor (ej: 5174)

# 2. O matar el proceso que usa el puerto 5173
# En Windows:
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

### Error 401: "Unauthorized"

**Problema**: Token inválido o expirado.

**Solución**:
```javascript
// Abrir consola del navegador (F12) y ejecutar:
localStorage.clear()
// Luego recargar la página e iniciar sesión nuevamente
```

## 📦 Estructura de Carpetas Detallada

```
front_examen/
├── node_modules/           # Dependencias (no versionar)
├── public/                 # Archivos estáticos
├── src/
│   ├── components/        # Componentes reutilizables
│   ├── context/          # Contextos de React
│   ├── pages/            # Páginas/Vistas principales
│   ├── services/         # Lógica de comunicación con API
│   ├── styles/           # Archivos CSS
│   ├── utils/            # Funciones auxiliares
│   ├── App.jsx           # Componente principal
│   └── main.jsx          # Punto de entrada
├── __tests__/            # Tests unitarios
├── .env                  # Variables de entorno (crear)
├── .gitignore           # Archivos a ignorar en Git
├── index.html           # HTML principal
├── jest.config.cjs      # Configuración de Jest
├── package.json         # Dependencias y scripts
├── README.md           # Documentación principal
└── vite.config.js      # Configuración de Vite
```

## 🚀 Deployment

### Build para Producción

```bash
# 1. Crear build optimizado
npm run build

# 2. Los archivos se generarán en la carpeta dist/
# 3. Subir el contenido de dist/ a tu servidor web
```

### Servidores Recomendados

- **Netlify**: Drag & drop de la carpeta dist
- **Vercel**: Conectar repositorio Git
- **GitHub Pages**: Usar gh-pages
- **Apache/Nginx**: Copiar dist/ al directorio web

## 📞 Soporte

Si encuentras problemas:

1. Revisa la consola del navegador (F12 → Console)
2. Revisa la consola del terminal donde corre `npm run dev`
3. Verifica que el backend esté funcionando correctamente
4. Revisa este documento de setup

## ✅ Checklist de Verificación

Antes de considerar que el setup está completo:

- [ ] Node.js v16+ instalado
- [ ] Dependencias instaladas (`npm install`)
- [ ] Backend corriendo en puerto 8080
- [ ] Frontend corriendo en puerto 5173
- [ ] Puedes ver la página de login
- [ ] Puedes iniciar sesión con un usuario
- [ ] Puedes navegar entre páginas
- [ ] Las peticiones HTTP funcionan correctamente

## 🎓 Recursos Adicionales

- [Documentación de React](https://react.dev)
- [Documentación de Vite](https://vitejs.dev)
- [Documentación de React Router](https://reactrouter.com)
- [Documentación de Axios](https://axios-http.com)

---

**¡Listo! Ahora puedes comenzar a usar LEVEL-UP GAMER Frontend** 🎮
