import React from 'react';
import { useAuth } from '../context/AuthContext';
import { ROLES } from '../utils/constants';
import { getPermissions } from '../utils/roleValidator';
import { DashboardCard, StatCard } from '../components/molecules';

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

      <div className="dashboard-stats">
        <StatCard
          title="Usuario Activo"
          value={user?.usuario || 'N/A'}
          icon="👤"
          variant="primary"
        />
        <StatCard
          title="Rol del Sistema"
          value={user?.rol || 'N/A'}
          icon="🔐"
          variant="success"
        />
      </div>

      <div className="dashboard-cards">
        {permissions.canViewGames && (
          <DashboardCard
            icon="🎮"
            title="Catálogo de Juegos"
            description="Explora nuestro catálogo de videojuegos disponibles"
            linkTo="/store"
            linkText="Ver Tienda"
          />
        )}

        {permissions.canManageGames && (
          <DashboardCard
            icon="📦"
            title="Gestión de Juegos"
            description="Administra el inventario de videojuegos"
            linkTo="/games"
            linkText="Gestionar"
          />
        )}

        {permissions.canViewOrders && (
          <DashboardCard
            icon="📋"
            title={user?.rol === ROLES.CLIENTE ? 'Mis Pedidos' : 'Pedidos'}
            description={user?.rol === ROLES.CLIENTE 
              ? 'Consulta el estado de tus pedidos' 
              : 'Gestiona los pedidos de la tienda'}
            linkTo="/orders"
            linkText="Ver Pedidos"
          />
        )}

        {permissions.canCreateOrder && (
          <DashboardCard
            icon="🛒"
            title="Nuevo Pedido"
            description="Crea un nuevo pedido de videojuegos"
            linkTo="/create-order"
            linkText="Crear Pedido"
          />
        )}

        {permissions.canViewUsers && (
          <DashboardCard
            icon="👥"
            title="Usuarios"
            description="Administra los usuarios del sistema"
            linkTo="/users"
            linkText="Gestionar Usuarios"
          />
        )}

        {permissions.canViewReports && (
          <DashboardCard
            icon="📊"
            title="Reportes"
            description="Consulta estadísticas y reportes de ventas"
            linkTo="/reports"
            linkText="Ver Reportes"
          />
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
