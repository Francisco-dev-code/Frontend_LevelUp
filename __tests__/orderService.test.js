import { getAllOrders, createOrder, updateOrderStatus, deleteOrder } from '../src/services/orderService';
import api from '../src/services/api';

jest.mock('../src/services/api');

describe('OrderService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getAllOrders', () => {
    test('debe obtener todos los pedidos', async () => {
      const mockOrders = [
        { id: 1, total: 100, estado: 'PENDIENTE' },
        { id: 2, total: 200, estado: 'ENVIADO' },
      ];
      api.get.mockResolvedValue({ data: mockOrders });

      const result = await getAllOrders();

      expect(api.get).toHaveBeenCalledWith('/pedidos');
      expect(result).toEqual(mockOrders);
    });
  });

  describe('createOrder', () => {
    test('debe crear un nuevo pedido', async () => {
      const newOrder = {
        detalles: [{ videojuegoId: 1, cantidad: 2 }],
        total: 119.98,
      };
      const createdOrder = { id: 1, ...newOrder };
      api.post.mockResolvedValue({ data: createdOrder });

      const result = await createOrder(newOrder);

      expect(api.post).toHaveBeenCalledWith('/pedidos', newOrder);
      expect(result).toEqual(createdOrder);
    });
  });

  describe('updateOrderStatus', () => {
    test('debe actualizar el estado de un pedido', async () => {
      const updatedOrder = { id: 1, estado: 'ENVIADO' };
      api.put.mockResolvedValue({ data: updatedOrder });

      const result = await updateOrderStatus(1, 'ENVIADO');

      expect(api.put).toHaveBeenCalledWith('/pedidos/1/estado', {
        estado: 'ENVIADO',
      });
      expect(result).toEqual(updatedOrder);
    });
  });

  describe('deleteOrder', () => {
    test('debe eliminar un pedido', async () => {
      api.delete.mockResolvedValue({ data: { success: true } });

      const result = await deleteOrder(1);

      expect(api.delete).toHaveBeenCalledWith('/pedidos/1');
      expect(result).toEqual({ success: true });
    });
  });
});
