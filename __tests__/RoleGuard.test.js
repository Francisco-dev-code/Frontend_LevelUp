import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '../src/context/AuthContext';
import RoleGuard from '../src/components/RoleGuard';

const TestComponent = () => <div>Contenido con Rol</div>;

const MockRoleGuard = ({ userRole, allowedRoles }) => {
  const mockUser = userRole ? { rol: userRole, usuario: 'test' } : null;
  
  return (
    <BrowserRouter>
      <AuthProvider>
        <RoleGuard allowedRoles={allowedRoles}>
          <TestComponent />
        </RoleGuard>
      </AuthProvider>
    </BrowserRouter>
  );
};

describe('RoleGuard Component', () => {
  test('debe mostrar contenido si el usuario tiene el rol permitido', () => {
    localStorage.getItem = jest.fn((key) => {
      if (key === 'token') return 'token';
      if (key === 'rol') return 'ADMIN';
      return null;
    });

    render(<MockRoleGuard userRole="ADMIN" allowedRoles={['ADMIN']} />);
    
    expect(screen.getByText(/Contenido con Rol/i)).toBeInTheDocument();
  });
});
