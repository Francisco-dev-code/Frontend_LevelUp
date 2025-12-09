import api from './api';

export const login = async (usuario, contrasena) => {
  try {
    const response = await api.post('/auth/login', { usuario, contrasena });
    const { token, rol, usuario: username } = response.data;
    
    if (token) {
      localStorage.setItem('token', token);
      localStorage.setItem('rol', rol);
      localStorage.setItem('usuario', username);
    }
    
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Error al iniciar sesión' };
  }
};

export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('rol');
  localStorage.removeItem('usuario');
};

export const validateToken = async (token) => {
  try {
    const response = await api.post('/auth/validate', { token });
    return response.data;
  } catch (error) {
    return { valid: false };
  }
};

export const getCurrentUser = () => {
  return {
    token: localStorage.getItem('token'),
    rol: localStorage.getItem('rol'),
    usuario: localStorage.getItem('usuario'),
  };
};

export const isAuthenticated = () => {
  return !!localStorage.getItem('token');
};

export const hasRole = (requiredRole) => {
  const userRole = localStorage.getItem('rol');
  return userRole === requiredRole;
};
