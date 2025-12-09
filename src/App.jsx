import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import RoleGuard from './components/RoleGuard';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Store from './pages/Store';
import GameList from './pages/GameList';
import OrderList from './pages/OrderList';
import CreateOrder from './pages/CreateOrder';
import UserManagement from './pages/UserManagement';
import Reports from './pages/Reports';
import { ROLES } from './utils/constants';
import './styles/styles.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route
            path="/*"
            element={
              <ProtectedRoute>
                <div className="app-container">
                  <Navbar />
                  <main className="main-content">
                    <Routes>
                      <Route path="/" element={<Navigate to="/dashboard" replace />} />
                      <Route path="/dashboard" element={<Dashboard />} />
                      <Route path="/store" element={<Store />} />
                      
                      <Route
                        path="/games"
                        element={
                          <RoleGuard allowedRoles={[ROLES.ADMIN]}>
                            <GameList />
                          </RoleGuard>
                        }
                      />
                      
                      <Route path="/orders" element={<OrderList />} />
                      
                      <Route
                        path="/create-order"
                        element={
                          <RoleGuard allowedRoles={[ROLES.ADMIN, ROLES.VENDEDOR, ROLES.CLIENTE]}>
                            <CreateOrder />
                          </RoleGuard>
                        }
                      />
                      
                      <Route
                        path="/users"
                        element={
                          <RoleGuard allowedRoles={[ROLES.ADMIN]}>
                            <UserManagement />
                          </RoleGuard>
                        }
                      />
                      
                      <Route
                        path="/reports"
                        element={
                          <RoleGuard allowedRoles={[ROLES.ADMIN, ROLES.VENDEDOR]}>
                            <Reports />
                          </RoleGuard>
                        }
                      />
                    </Routes>
                  </main>
                </div>
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
