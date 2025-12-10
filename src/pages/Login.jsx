import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login as loginService } from '../services/authService';
import { useAuth } from '../context/AuthContext';
import { LoginForm } from '../components/organisms';

const Login = () => {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (formData) => {
    setError('');
    setLoading(true);

    try {
      // El backend usa 'usuario' y 'contrasena', pero el formulario usa 'email' y 'password'
      const userData = await loginService(formData.email, formData.password);
      login(userData);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>🎮 LEVEL-UP GAMER</h1>
          <p>Tienda de Videojuegos</p>
        </div>
        
        <LoginForm 
          onSubmit={handleSubmit}
          loading={loading}
          error={error}
        />

        <div className="login-footer">
          <p>Sistema de Gestión de Videojuegos</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
