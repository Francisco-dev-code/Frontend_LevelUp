import { login, logout, validateToken, isAuthenticated, hasRole } from '../src/services/authService';
import api from '../src/services/api';

jest.mock('../src/services/api');

describe('AuthService', () => {
  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
  });

  describe('login', () => {
    test('debe guardar token y datos del usuario en localStorage', async () => {
      const mockResponse = {
        data: {
          token: 'test-token',
          rol: 'ADMIN',
          usuario: 'admin',
        },
      };
      api.post.mockResolvedValue(mockResponse);

      const result = await login('admin', 'password');

      expect(api.post).toHaveBeenCalledWith('/auth/login', {
        usuario: 'admin',
        contrasena: 'password',
      });
      expect(localStorage.setItem).toHaveBeenCalledWith('token', 'test-token');
      expect(localStorage.setItem).toHaveBeenCalledWith('rol', 'ADMIN');
      expect(localStorage.setItem).toHaveBeenCalledWith('usuario', 'admin');
      expect(result).toEqual(mockResponse.data);
    });

    test('debe lanzar error si el login falla', async () => {
      const mockError = {
        response: {
          data: { message: 'Credenciales inválidas' },
        },
      };
      api.post.mockRejectedValue(mockError);

      await expect(login('admin', 'wrong')).rejects.toEqual({
        message: 'Credenciales inválidas',
      });
    });
  });

  describe('logout', () => {
    test('debe limpiar localStorage', () => {
      logout();

      expect(localStorage.removeItem).toHaveBeenCalledWith('token');
      expect(localStorage.removeItem).toHaveBeenCalledWith('rol');
      expect(localStorage.removeItem).toHaveBeenCalledWith('usuario');
    });
  });

  describe('validateToken', () => {
    test('debe validar token correctamente', async () => {
      const mockResponse = {
        data: { valid: true, rol: 'ADMIN', usuario: 'admin' },
      };
      api.post.mockResolvedValue(mockResponse);

      const result = await validateToken('test-token');

      expect(api.post).toHaveBeenCalledWith('/auth/validate', {
        token: 'test-token',
      });
      expect(result).toEqual(mockResponse.data);
    });

    test('debe retornar valid: false si hay error', async () => {
      api.post.mockRejectedValue(new Error('Error'));

      const result = await validateToken('invalid-token');

      expect(result).toEqual({ valid: false });
    });
  });

  describe('isAuthenticated', () => {
    test('debe retornar true si hay token', () => {
      localStorage.getItem.mockReturnValue('test-token');

      expect(isAuthenticated()).toBe(true);
    });

    test('debe retornar false si no hay token', () => {
      localStorage.getItem.mockReturnValue(null);

      expect(isAuthenticated()).toBe(false);
    });
  });

  describe('hasRole', () => {
    test('debe retornar true si el rol coincide', () => {
      localStorage.getItem.mockReturnValue('ADMIN');

      expect(hasRole('ADMIN')).toBe(true);
    });

    test('debe retornar false si el rol no coincide', () => {
      localStorage.getItem.mockReturnValue('CLIENTE');

      expect(hasRole('ADMIN')).toBe(false);
    });
  });
});
