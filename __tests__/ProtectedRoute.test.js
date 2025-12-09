import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '../src/context/AuthContext';
import ProtectedRoute from '../src/components/ProtectedRoute';

const TestComponent = () => <div>Contenido Protegido</div>;

const MockProtectedRoute = ({ isAuth }) => {
  localStorage.getItem = jest.fn(() => isAuth ? 'token' : null);
  
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <TestComponent />
              </ProtectedRoute>
            }
          />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
};

describe('ProtectedRoute Component', () => {
  test('debe mostrar el contenido si el usuario está autenticado', () => {
    render(<MockProtectedRoute isAuth={true} />);
    
    expect(screen.getByText(/Contenido Protegido/i)).toBeInTheDocument();
  });
});
