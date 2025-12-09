import { ROLES } from './constants';

/**
 * Valida si un usuario tiene el rol requerido
 */
export const hasRole = (userRole, requiredRole) => {
  return userRole === requiredRole;
};

/**
 * Valida si un usuario tiene al menos uno de los roles permitidos
 */
export const hasAnyRole = (userRole, allowedRoles) => {
  return allowedRoles.includes(userRole);
};

/**
 * Verifica si el usuario es administrador
 */
export const isAdmin = (userRole) => {
  return userRole === ROLES.ADMIN;
};

/**
 * Verifica si el usuario es vendedor
 */
export const isVendedor = (userRole) => {
  return userRole === ROLES.VENDEDOR;
};

/**
 * Verifica si el usuario es cliente
 */
export const isCliente = (userRole) => {
  return userRole === ROLES.CLIENTE;
};

/**
 * Obtiene los permisos basados en el rol
 */
export const getPermissions = (userRole) => {
  const permissions = {
    canViewGames: true,
    canManageGames: false,
    canViewOrders: false,
    canManageOrders: false,
    canCreateOrder: false,
    canViewUsers: false,
    canManageUsers: false,
    canViewReports: false,
  };

  switch (userRole) {
    case ROLES.ADMIN:
      return {
        canViewGames: true,
        canManageGames: true,
        canViewOrders: true,
        canManageOrders: true,
        canCreateOrder: true,
        canViewUsers: true,
        canManageUsers: true,
        canViewReports: true,
      };
    case ROLES.VENDEDOR:
      return {
        canViewGames: true,
        canManageGames: false,
        canViewOrders: true,
        canManageOrders: true,
        canCreateOrder: true,
        canViewUsers: false,
        canManageUsers: false,
        canViewReports: true,
      };
    case ROLES.CLIENTE:
      return {
        canViewGames: true,
        canManageGames: false,
        canViewOrders: true,
        canManageOrders: false,
        canCreateOrder: true,
        canViewUsers: false,
        canManageUsers: false,
        canViewReports: false,
      };
    default:
      return permissions;
  }
};
