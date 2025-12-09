import React, { useState, useEffect } from 'react';
import { getAvailableGames } from '../services/gameService';
import { createOrder } from '../services/orderService';
import { useNavigate } from 'react-router-dom';

const CreateOrder = () => {
  const [games, setGames] = useState([]);
  const [selectedGames, setSelectedGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchGames();
  }, []);

  const fetchGames = async () => {
    try {
      setLoading(true);
      const data = await getAvailableGames();
      setGames(data);
    } catch (err) {
      setError(err.message || 'Error al cargar videojuegos');
    } finally {
      setLoading(false);
    }
  };

  const handleAddGame = (game) => {
    const existing = selectedGames.find(g => g.id === game.id);
    if (existing) {
      if (existing.cantidad < game.stock) {
        setSelectedGames(selectedGames.map(g =>
          g.id === game.id ? { ...g, cantidad: g.cantidad + 1 } : g
        ));
      } else {
        alert('No hay suficiente stock disponible');
      }
    } else {
      setSelectedGames([...selectedGames, { ...game, cantidad: 1 }]);
    }
  };

  const handleRemoveGame = (gameId) => {
    setSelectedGames(selectedGames.filter(g => g.id !== gameId));
  };

  const handleQuantityChange = (gameId, newQuantity) => {
    const game = games.find(g => g.id === gameId);
    if (newQuantity > game.stock) {
      alert('No hay suficiente stock disponible');
      return;
    }
    if (newQuantity < 1) {
      handleRemoveGame(gameId);
      return;
    }
    setSelectedGames(selectedGames.map(g =>
      g.id === gameId ? { ...g, cantidad: parseInt(newQuantity) } : g
    ));
  };

  const calculateTotal = () => {
    return selectedGames.reduce((sum, game) => sum + (game.precio * game.cantidad), 0);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (selectedGames.length === 0) {
      setError('Debes seleccionar al menos un videojuego');
      return;
    }

    try {
      const orderData = {
        detalles: selectedGames.map(game => ({
          videojuegoId: game.id,
          cantidad: game.cantidad,
          precioUnitario: game.precio,
        })),
        total: calculateTotal(),
      };

      await createOrder(orderData);
      setSuccess('Pedido creado exitosamente');
      setTimeout(() => {
        navigate('/orders');
      }, 2000);
    } catch (err) {
      setError(err.message || 'Error al crear pedido');
    }
  };

  if (loading) {
    return <div className="loading">Cargando...</div>;
  }

  return (
    <div className="create-order-container">
      <h1>Crear Nuevo Pedido</h1>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <div className="order-content">
        <div className="available-games">
          <h2>Videojuegos Disponibles</h2>
          <div className="games-list">
            {games.map((game) => (
              <div key={game.id} className="game-item">
                <div className="game-info">
                  <h3>{game.nombre}</h3>
                  <p>{game.plataforma} - {game.categoria}</p>
                  <p className="price">${game.precio}</p>
                  <p className="stock">Stock: {game.stock}</p>
                </div>
                <button
                  onClick={() => handleAddGame(game)}
                  className="add-game-btn"
                  disabled={game.stock === 0}
                >
                  Agregar
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="order-summary">
          <h2>Resumen del Pedido</h2>
          {selectedGames.length === 0 ? (
            <p className="empty-cart">No hay juegos seleccionados</p>
          ) : (
            <>
              <div className="selected-games">
                {selectedGames.map((game) => (
                  <div key={game.id} className="selected-game">
                    <div className="game-details">
                      <h4>{game.nombre}</h4>
                      <p>${game.precio} c/u</p>
                    </div>
                    <div className="game-controls">
                      <input
                        type="number"
                        min="1"
                        max={game.stock}
                        value={game.cantidad}
                        onChange={(e) => handleQuantityChange(game.id, e.target.value)}
                        className="quantity-input"
                      />
                      <button
                        onClick={() => handleRemoveGame(game.id)}
                        className="remove-btn"
                      >
                        ✕
                      </button>
                    </div>
                    <div className="subtotal">
                      ${(game.precio * game.cantidad).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
              <div className="order-total">
                <h3>Total: ${calculateTotal().toFixed(2)}</h3>
              </div>
              <button onClick={handleSubmit} className="submit-order-btn">
                Confirmar Pedido
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreateOrder;
