import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ROLES } from '../utils/constants';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          🎮 LEVEL-UP GAMER
        </Link>
        
        <div className="navbar-menu">
          <Link to="/dashboard" className="navbar-link">
            Dashboard
          </Link>
          
          <Link to="/store" className="navbar-link">
            Tienda
          </Link>
          
          {user?.rol === ROLES.ADMIN && (
            <>
              <Link to="/games" className="navbar-link">
                Gestión de Juegos
              </Link>
              <Link to="/users" className="navbar-link">
                Usuarios
              </Link>
            </>
          )}
          
          {(user?.rol === ROLES.ADMIN || user?.rol === ROLES.VENDEDOR) && (
            <>
              <Link to="/orders" className="navbar-link">
                Pedidos
              </Link>
              <Link to="/reports" className="navbar-link">
                Reportes
              </Link>
            </>
          )}
          
          {user?.rol === ROLES.CLIENTE && (
            <Link to="/orders" className="navbar-link">
              Mis Pedidos
            </Link>
          )}
        </div>
        
        <div className="navbar-user">
          <span className="user-info">
            {user?.usuario} ({user?.rol})
          </span>
          <button onClick={handleLogout} className="logout-button">
            Cerrar Sesión
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
