import { getAllGames, getGameById, createGame, updateGame, deleteGame } from '../src/services/gameService';
import api from '../src/services/api';

jest.mock('../src/services/api');

describe('GameService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getAllGames', () => {
    test('debe obtener todos los videojuegos', async () => {
      const mockGames = [
        { id: 1, nombre: 'FIFA 24', precio: 59.99 },
        { id: 2, nombre: 'Call of Duty', precio: 69.99 },
      ];
      api.get.mockResolvedValue({ data: mockGames });

      const result = await getAllGames();

      expect(api.get).toHaveBeenCalledWith('/videojuegos');
      expect(result).toEqual(mockGames);
    });

    test('debe manejar errores al obtener videojuegos', async () => {
      api.get.mockRejectedValue({
        response: { data: { message: 'Error al obtener' } },
      });

      await expect(getAllGames()).rejects.toEqual({
        message: 'Error al obtener',
      });
    });
  });

  describe('getGameById', () => {
    test('debe obtener un videojuego por ID', async () => {
      const mockGame = { id: 1, nombre: 'FIFA 24', precio: 59.99 };
      api.get.mockResolvedValue({ data: mockGame });

      const result = await getGameById(1);

      expect(api.get).toHaveBeenCalledWith('/videojuegos/1');
      expect(result).toEqual(mockGame);
    });
  });

  describe('createGame', () => {
    test('debe crear un nuevo videojuego', async () => {
      const newGame = { nombre: 'Nuevo Juego', precio: 49.99 };
      const createdGame = { id: 3, ...newGame };
      api.post.mockResolvedValue({ data: createdGame });

      const result = await createGame(newGame);

      expect(api.post).toHaveBeenCalledWith('/videojuegos', newGame);
      expect(result).toEqual(createdGame);
    });
  });

  describe('updateGame', () => {
    test('debe actualizar un videojuego', async () => {
      const updatedGame = { nombre: 'Juego Actualizado', precio: 39.99 };
      api.put.mockResolvedValue({ data: updatedGame });

      const result = await updateGame(1, updatedGame);

      expect(api.put).toHaveBeenCalledWith('/videojuegos/1', updatedGame);
      expect(result).toEqual(updatedGame);
    });
  });

  describe('deleteGame', () => {
    test('debe eliminar un videojuego', async () => {
      api.delete.mockResolvedValue({ data: { success: true } });

      const result = await deleteGame(1);

      expect(api.delete).toHaveBeenCalledWith('/videojuegos/1');
      expect(result).toEqual({ success: true });
    });
  });
});
