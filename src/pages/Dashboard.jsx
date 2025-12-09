import React from 'react';
import { useAuth } from '../context/AuthContext';
import { ROLES } from '../utils/constants';
import { getPermissions } from '../utils/roleValidator';

const Dashboard = () => {
  const { user } = useAuth();
  const permissions = getPermissions(user?.rol);

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Bienvenido a LEVEL-UP GAMER</h1>
        <p className="user-greeting">
          Hola, <strong>{user?.usuario}</strong> - Rol: <strong>{user?.rol}</strong>
        </p>
      </div>

      <div className="dashboard-cards">
        {permissions.canViewGames && (
          <div className="dashboard-card">
            <div className="card-icon">🎮</div>
            <h3>Catálogo de Juegos</h3>
            <p>Explora nuestro catálogo de videojuegos disponibles</p>
            <a href="/store" className="card-link">Ver Tienda</a>
          </div>
        )}

        {permissions.canManageGames && (
          <div className="dashboard-card">
            <div className="card-icon">📦</div>
            <h3>Gestión de Juegos</h3>
            <p>Administra el inventario de videojuegos</p>
            <a href="/games" className="card-link">Gestionar</a>
          </div>
        )}

        {permissions.canViewOrders && (
          <div className="dashboard-card">
            <div className="card-icon">📋</div>
            <h3>{user?.rol === ROLES.CLIENTE ? 'Mis Pedidos' : 'Pedidos'}</h3>
            <p>
              {user?.rol === ROLES.CLIENTE 
                ? 'Consulta el estado de tus pedidos' 
                : 'Gestiona los pedidos de la tienda'}
            </p>
            <a href="/orders" className="card-link">Ver Pedidos</a>
          </div>
        )}

        {permissions.canCreateOrder && (
          <div className="dashboard-card">
            <div className="card-icon">🛒</div>
            <h3>Nuevo Pedido</h3>
            <p>Crea un nuevo pedido de videojuegos</p>
            <a href="/create-order" className="card-link">Crear Pedido</a>
          </div>
        )}

        {permissions.canViewUsers && (
          <div className="dashboard-card">
            <div className="card-icon">👥</div>
            <h3>Usuarios</h3>
            <p>Administra los usuarios del sistema</p>
            <a href="/users" className="card-link">Gestionar Usuarios</a>
          </div>
        )}

        {permissions.canViewReports && (
          <div className="dashboard-card">
            <div className="card-icon">📊</div>
            <h3>Reportes</h3>
            <p>Consulta estadísticas y reportes de ventas</p>
            <a href="/reports" className="card-link">Ver Reportes</a>
          </div>
        )}
      </div>

      <div className="dashboard-info">
        <h2>Información del Sistema</h2>
        <div className="info-grid">
          <div className="info-item">
            <strong>Rol:</strong> {user?.rol}
          </div>
          <div className="info-item">
            <strong>Permisos:</strong>
            <ul>
              {permissions.canManageGames && <li>Gestión de videojuegos</li>}
              {permissions.canManageOrders && <li>Gestión de pedidos</li>}
              {permissions.canManageUsers && <li>Gestión de usuarios</li>}
              {permissions.canViewReports && <li>Visualización de reportes</li>}
              {permissions.canCreateOrder && <li>Creación de pedidos</li>}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
