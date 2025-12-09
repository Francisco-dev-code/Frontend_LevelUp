import api from './api';

// Obtener todos los pedidos
export const getAllOrders = async () => {
  try {
    const response = await api.get('/pedidos');
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Error al obtener pedidos' };
  }
};

// Obtener pedido por ID
export const getOrderById = async (id) => {
  try {
    const response = await api.get(`/pedidos/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Error al obtener pedido' };
  }
};

// Crear nuevo pedido (Cliente)
export const createOrder = async (orderData) => {
  try {
    const response = await api.post('/pedidos', orderData);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Error al crear pedido' };
  }
};

// Actualizar estado del pedido (Admin/Vendedor)
export const updateOrderStatus = async (id, status) => {
  try {
    const response = await api.put(`/pedidos/${id}/estado`, { estado: status });
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Error al actualizar estado del pedido' };
  }
};

// Eliminar pedido (Admin)
export const deleteOrder = async (id) => {
  try {
    const response = await api.delete(`/pedidos/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Error al eliminar pedido' };
  }
};

// Obtener pedidos por cliente
export const getOrdersByClient = async (clientId) => {
  try {
    const response = await api.get(`/pedidos/cliente/${clientId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Error al obtener pedidos del cliente' };
  }
};

// Obtener mis pedidos (usuario autenticado)
export const getMyOrders = async () => {
  try {
    const response = await api.get('/pedidos/mis-pedidos');
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Error al obtener mis pedidos' };
  }
};
