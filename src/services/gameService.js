import api from './api';

// Obtener todos los videojuegos
export const getAllGames = async () => {
  try {
    const response = await api.get('/videojuegos');
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Error al obtener videojuegos' };
  }
};

// Obtener videojuego por ID
export const getGameById = async (id) => {
  try {
    const response = await api.get(`/videojuegos/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Error al obtener videojuego' };
  }
};

// Crear nuevo videojuego (Admin)
export const createGame = async (gameData) => {
  try {
    const response = await api.post('/videojuegos', gameData);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Error al crear videojuego' };
  }
};

// Actualizar videojuego (Admin)
export const updateGame = async (id, gameData) => {
  try {
    const response = await api.put(`/videojuegos/${id}`, gameData);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Error al actualizar videojuego' };
  }
};

// Eliminar videojuego (Admin)
export const deleteGame = async (id) => {
  try {
    const response = await api.delete(`/videojuegos/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Error al eliminar videojuego' };
  }
};

// Buscar videojuegos por categoría
export const getGamesByCategory = async (category) => {
  try {
    const response = await api.get(`/videojuegos/categoria/${category}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Error al buscar por categoría' };
  }
};

// Buscar videojuegos disponibles
export const getAvailableGames = async () => {
  try {
    const response = await api.get('/videojuegos/disponibles');
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Error al obtener videojuegos disponibles' };
  }
};
