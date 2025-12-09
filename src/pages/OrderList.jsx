import React, { useState, useEffect } from 'react';
import { getAllOrders, getMyOrders, updateOrderStatus, deleteOrder } from '../services/orderService';
import { useAuth } from '../context/AuthContext';
import { ROLES, ORDER_STATUS } from '../utils/constants';

const OrderList = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();
  const isClient = user?.rol === ROLES.CLIENTE;

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const data = isClient ? await getMyOrders() : await getAllOrders();
      setOrders(data);
    } catch (err) {
      setError(err.message || 'Error al cargar pedidos');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await updateOrderStatus(orderId, newStatus);
      await fetchOrders();
    } catch (err) {
      setError(err.message || 'Error al actualizar estado');
    }
  };

  const handleDelete = async (orderId) => {
    if (window.confirm('¿Estás seguro de eliminar este pedido?')) {
      try {
        await deleteOrder(orderId);
        await fetchOrders();
      } catch (err) {
        setError(err.message || 'Error al eliminar pedido');
      }
    }
  };

  const getStatusClass = (status) => {
    const classes = {
      PENDIENTE: 'status-pending',
      EN_PROCESO: 'status-processing',
      ENVIADO: 'status-shipped',
      ENTREGADO: 'status-delivered',
      CANCELADO: 'status-cancelled',
    };
    return classes[status] || '';
  };

  if (loading) {
    return <div className="loading">Cargando pedidos...</div>;
  }

  return (
    <div className="order-list-container">
      <div className="order-list-header">
        <h1>{isClient ? 'Mis Pedidos' : 'Gestión de Pedidos'}</h1>
        {!isClient && (
          <a href="/create-order" className="add-button">
            + Nuevo Pedido
          </a>
        )}
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="orders-table-container">
        <table className="orders-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Cliente</th>
              <th>Fecha</th>
              <th>Total</th>
              <th>Estado</th>
              {!isClient && <th>Acciones</th>}
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan={isClient ? 5 : 6} className="no-data">
                  No hay pedidos registrados
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{order.clienteNombre || order.clienteId}</td>
                  <td>{new Date(order.fecha).toLocaleDateString()}</td>
                  <td>${order.total?.toFixed(2)}</td>
                  <td>
                    {!isClient && order.estado !== ORDER_STATUS.CANCELADO && order.estado !== ORDER_STATUS.ENTREGADO ? (
                      <select
                        value={order.estado}
                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                        className={`status-select ${getStatusClass(order.estado)}`}
                      >
                        {Object.entries(ORDER_STATUS).map(([key, value]) => (
                          <option key={key} value={key}>{value}</option>
                        ))}
                      </select>
                    ) : (
                      <span className={`status-badge ${getStatusClass(order.estado)}`}>
                        {order.estado}
                      </span>
                    )}
                  </td>
                  {!isClient && (
                    <td>
                      <button
                        onClick={() => handleDelete(order.id)}
                        className="delete-btn"
                        disabled={order.estado === ORDER_STATUS.ENTREGADO}
                      >
                        Eliminar
                      </button>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderList;
