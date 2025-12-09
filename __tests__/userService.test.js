import { getAllUsers, createUser, updateUser, deleteUser } from '../src/services/userService';
import api from '../src/services/api';

jest.mock('../src/services/api');

describe('UserService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getAllUsers', () => {
    test('debe obtener todos los usuarios', async () => {
      const mockUsers = [
        { id: 1, usuario: 'admin', rol: 'ADMIN' },
        { id: 2, usuario: 'cliente', rol: 'CLIENTE' },
      ];
      api.get.mockResolvedValue({ data: mockUsers });

      const result = await getAllUsers();

      expect(api.get).toHaveBeenCalledWith('/usuarios');
      expect(result).toEqual(mockUsers);
    });
  });

  describe('createUser', () => {
    test('debe crear un nuevo usuario', async () => {
      const newUser = {
        usuario: 'nuevo',
        contrasena: 'password',
        rol: 'CLIENTE',
      };
      const createdUser = { id: 3, ...newUser };
      api.post.mockResolvedValue({ data: createdUser });

      const result = await createUser(newUser);

      expect(api.post).toHaveBeenCalledWith('/usuarios', newUser);
      expect(result).toEqual(createdUser);
    });
  });

  describe('updateUser', () => {
    test('debe actualizar un usuario', async () => {
      const updatedUser = { usuario: 'actualizado', rol: 'VENDEDOR' };
      api.put.mockResolvedValue({ data: updatedUser });

      const result = await updateUser(1, updatedUser);

      expect(api.put).toHaveBeenCalledWith('/usuarios/1', updatedUser);
      expect(result).toEqual(updatedUser);
    });
  });

  describe('deleteUser', () => {
    test('debe eliminar un usuario', async () => {
      api.delete.mockResolvedValue({ data: { success: true } });

      const result = await deleteUser(1);

      expect(api.delete).toHaveBeenCalledWith('/usuarios/1');
      expect(result).toEqual({ success: true });
    });
  });
});
