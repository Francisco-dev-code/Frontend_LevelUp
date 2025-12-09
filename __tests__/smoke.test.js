import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import App from '../src/App';

describe('Smoke Test', () => {
  test('La aplicación se renderiza sin errores', () => {
    // Mock de localStorage
    Storage.prototype.getItem = jest.fn(() => null);
    
    render(
      <BrowserRouter>
        <App />
      </BrowserRouter>
    );
    
    // Verificar que la aplicación se renderiza
    expect(document.body).toBeTruthy();
  });
});
