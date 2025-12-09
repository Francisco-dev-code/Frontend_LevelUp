import api from './api';

// Obtener todos los usuarios (Admin)
export const getAllUsers = async () => {
  try {
    const response = await api.get('/usuarios');
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Error al obtener usuarios' };
  }
};

// Obtener usuario por ID
export const getUserById = async (id) => {
  try {
    const response = await api.get(`/usuarios/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Error al obtener usuario' };
  }
};

// Crear nuevo usuario (Admin)
export const createUser = async (userData) => {
  try {
    const response = await api.post('/usuarios', userData);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Error al crear usuario' };
  }
};

// Actualizar usuario (Admin)
export const updateUser = async (id, userData) => {
  try {
    const response = await api.put(`/usuarios/${id}`, userData);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Error al actualizar usuario' };
  }
};

// Eliminar usuario (Admin)
export const deleteUser = async (id) => {
  try {
    const response = await api.delete(`/usuarios/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Error al eliminar usuario' };
  }
};

// Cambiar contraseña
export const changePassword = async (oldPassword, newPassword) => {
  try {
    const response = await api.post('/usuarios/cambiar-contrasena', {
      contrasenaActual: oldPassword,
      contrasenaNueva: newPassword,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Error al cambiar contraseña' };
  }
};
