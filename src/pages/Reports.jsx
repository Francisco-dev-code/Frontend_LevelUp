import React, { useState, useEffect } from 'react';
import { getAllOrders } from '../services/orderService';
import { getAllGames } from '../services/gameService';

const Reports = () => {
  const [orders, setOrders] = useState([]);
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [dateFilter, setDateFilter] = useState({
    startDate: '',
    endDate: '',
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [ordersData, gamesData] = await Promise.all([
        getAllOrders(),
        getAllGames(),
      ]);
      setOrders(ordersData);
      setGames(gamesData);
    } catch (err) {
      setError(err.message || 'Error al cargar datos');
    } finally {
      setLoading(false);
    }
  };

  const getFilteredOrders = () => {
    if (!dateFilter.startDate || !dateFilter.endDate) {
      return orders;
    }
    return orders.filter(order => {
      const orderDate = new Date(order.fecha);
      const start = new Date(dateFilter.startDate);
      const end = new Date(dateFilter.endDate);
      return orderDate >= start && orderDate <= end;
    });
  };

  const calculateStatistics = () => {
    const filteredOrders = getFilteredOrders();
    const totalSales = filteredOrders.reduce((sum, order) => sum + (order.total || 0), 0);
    const totalOrders = filteredOrders.length;
    const averageOrderValue = totalOrders > 0 ? totalSales / totalOrders : 0;

    const ordersByStatus = filteredOrders.reduce((acc, order) => {
      acc[order.estado] = (acc[order.estado] || 0) + 1;
      return acc;
    }, {});

    const totalGames = games.length;
    const totalStock = games.reduce((sum, game) => sum + (game.stock || 0), 0);
    const outOfStock = games.filter(game => game.stock === 0).length;

    return {
      totalSales,
      totalOrders,
      averageOrderValue,
      ordersByStatus,
      totalGames,
      totalStock,
      outOfStock,
    };
  };

  const stats = calculateStatistics();

  const getTopSellingGames = () => {
    const gameSales = {};
    orders.forEach(order => {
      order.detalles?.forEach(detail => {
        if (!gameSales[detail.videojuegoId]) {
          gameSales[detail.videojuegoId] = {
            cantidad: 0,
            total: 0,
          };
        }
        gameSales[detail.videojuegoId].cantidad += detail.cantidad;
        gameSales[detail.videojuegoId].total += detail.cantidad * detail.precioUnitario;
      });
    });

    return Object.entries(gameSales)
      .map(([id, data]) => {
        const game = games.find(g => g.id === parseInt(id));
        return {
          nombre: game?.nombre || `Juego ID: ${id}`,
          ...data,
        };
      })
      .sort((a, b) => b.cantidad - a.cantidad)
      .slice(0, 5);
  };

  if (loading) {
    return <div className="loading">Cargando reportes...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="reports-container">
      <h1>📊 Reportes y Estadísticas</h1>

      <div className="date-filter">
        <label>
          Fecha Inicio:
          <input
            type="date"
            value={dateFilter.startDate}
            onChange={(e) => setDateFilter({ ...dateFilter, startDate: e.target.value })}
          />
        </label>
        <label>
          Fecha Fin:
          <input
            type="date"
            value={dateFilter.endDate}
            onChange={(e) => setDateFilter({ ...dateFilter, endDate: e.target.value })}
          />
        </label>
        <button onClick={() => setDateFilter({ startDate: '', endDate: '' })}>
          Limpiar Filtros
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Ventas Totales</h3>
          <p className="stat-value">${stats.totalSales.toFixed(2)}</p>
        </div>
        <div className="stat-card">
          <h3>Total Pedidos</h3>
          <p className="stat-value">{stats.totalOrders}</p>
        </div>
        <div className="stat-card">
          <h3>Valor Promedio</h3>
          <p className="stat-value">${stats.averageOrderValue.toFixed(2)}</p>
        </div>
        <div className="stat-card">
          <h3>Total Videojuegos</h3>
          <p className="stat-value">{stats.totalGames}</p>
        </div>
      </div>

      <div className="reports-row">
        <div className="report-section">
          <h2>Pedidos por Estado</h2>
          <div className="status-stats">
            {Object.entries(stats.ordersByStatus).map(([status, count]) => (
              <div key={status} className="status-stat-item">
                <span className="status-name">{status}</span>
                <span className="status-count">{count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="report-section">
          <h2>Inventario</h2>
          <div className="inventory-stats">
            <p>Stock Total: <strong>{stats.totalStock}</strong></p>
            <p>Sin Stock: <strong>{stats.outOfStock}</strong></p>
            <p>Disponibles: <strong>{stats.totalGames - stats.outOfStock}</strong></p>
          </div>
        </div>
      </div>

      <div className="report-section full-width">
        <h2>Top 5 Videojuegos Más Vendidos</h2>
        <table className="top-games-table">
          <thead>
            <tr>
              <th>Videojuego</th>
              <th>Unidades Vendidas</th>
              <th>Total Ventas</th>
            </tr>
          </thead>
          <tbody>
            {getTopSellingGames().map((game, index) => (
              <tr key={index}>
                <td>{game.nombre}</td>
                <td>{game.cantidad}</td>
                <td>${game.total.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Reports;
