// Roles de usuario
export const ROLES = {
  ADMIN: 'ADMIN',
  VENDEDOR: 'VENDEDOR',
  CLIENTE: 'CLIENTE',
};

// Estados de pedido
export const ORDER_STATUS = {
  PENDIENTE: 'PENDIENTE',
  EN_PROCESO: 'EN_PROCESO',
  ENVIADO: 'ENVIADO',
  ENTREGADO: 'ENTREGADO',
  CANCELADO: 'CANCELADO',
};

// Categorías de videojuegos
export const GAME_CATEGORIES = {
  ACCION: 'ACCION',
  AVENTURA: 'AVENTURA',
  RPG: 'RPG',
  DEPORTES: 'DEPORTES',
  ESTRATEGIA: 'ESTRATEGIA',
  SIMULACION: 'SIMULACION',
  SHOOTER: 'SHOOTER',
  TERROR: 'TERROR',
  PLATAFORMAS: 'PLATAFORMAS',
  LUCHA: 'LUCHA',
};

// Plataformas
export const PLATFORMS = {
  PS5: 'PlayStation 5',
  PS4: 'PlayStation 4',
  XBOX_SERIES: 'Xbox Series X/S',
  XBOX_ONE: 'Xbox One',
  NINTENDO_SWITCH: 'Nintendo Switch',
  PC: 'PC',
};

// Rutas de navegación
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  DASHBOARD: '/dashboard',
  STORE: '/store',
  GAME_LIST: '/games',
  ORDER_LIST: '/orders',
  CREATE_ORDER: '/create-order',
  USER_MANAGEMENT: '/users',
  REPORTS: '/reports',
};

// Mensajes de error comunes
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Error de conexión. Por favor, verifica tu conexión a internet.',
  UNAUTHORIZED: 'No tienes permisos para acceder a esta sección.',
  SESSION_EXPIRED: 'Tu sesión ha expirado. Por favor, inicia sesión nuevamente.',
  INVALID_CREDENTIALS: 'Usuario o contraseña incorrectos.',
  SERVER_ERROR: 'Error del servidor. Por favor, intenta más tarde.',
};

// Configuración de la API
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
  TIMEOUT: 30000,
};
