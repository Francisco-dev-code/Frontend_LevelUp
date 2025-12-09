import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '../src/context/AuthContext';
import Navbar from '../src/components/Navbar';

const MockNavbar = () => (
  <BrowserRouter>
    <AuthProvider>
      <Navbar />
    </AuthProvider>
  </BrowserRouter>
);

describe('Navbar Component', () => {
  test('debe renderizar el logo de LEVEL-UP GAMER', () => {
    render(<MockNavbar />);
    
    const logo = screen.getByText(/LEVEL-UP GAMER/i);
    expect(logo).toBeInTheDocument();
  });

  test('debe mostrar el botón de cerrar sesión', () => {
    render(<MockNavbar />);
    
    const logoutButton = screen.getByText(/Cerrar Sesión/i);
    expect(logoutButton).toBeInTheDocument();
  });
});
