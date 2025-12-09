import React, { useState, useEffect } from 'react';
import { getAllGames, getAvailableGames, getGamesByCategory } from '../services/gameService';
import { GAME_CATEGORIES } from '../utils/constants';

const Store = () => {
  const [games, setGames] = useState([]);
  const [filteredGames, setFilteredGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('TODOS');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchGames();
  }, []);

  useEffect(() => {
    filterGames();
  }, [selectedCategory, searchTerm, games]);

  const fetchGames = async () => {
    try {
      setLoading(true);
      const data = await getAvailableGames();
      setGames(data);
      setFilteredGames(data);
    } catch (err) {
      setError(err.message || 'Error al cargar videojuegos');
    } finally {
      setLoading(false);
    }
  };

  const filterGames = () => {
    let filtered = [...games];

    if (selectedCategory !== 'TODOS') {
      filtered = filtered.filter(game => game.categoria === selectedCategory);
    }

    if (searchTerm) {
      filtered = filtered.filter(game =>
        game.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        game.descripcion?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredGames(filtered);
  };

  if (loading) {
    return <div className="loading">Cargando videojuegos...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="store-container">
      <div className="store-header">
        <h1>🎮 Tienda de Videojuegos</h1>
        <p>Encuentra los mejores juegos para tu plataforma favorita</p>
      </div>

      <div className="store-filters">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Buscar videojuegos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="category-filters">
          <button
            className={selectedCategory === 'TODOS' ? 'active' : ''}
            onClick={() => setSelectedCategory('TODOS')}
          >
            Todos
          </button>
          {Object.entries(GAME_CATEGORIES).map(([key, value]) => (
            <button
              key={key}
              className={selectedCategory === key ? 'active' : ''}
              onClick={() => setSelectedCategory(key)}
            >
              {value}
            </button>
          ))}
        </div>
      </div>

      <div className="games-grid">
        {filteredGames.length === 0 ? (
          <div className="no-games">
            <p>No se encontraron videojuegos</p>
          </div>
        ) : (
          filteredGames.map((game) => (
            <div key={game.id} className="game-card">
              <div className="game-image">
                <span className="game-icon">🎮</span>
              </div>
              <div className="game-info">
                <h3>{game.nombre}</h3>
                <p className="game-category">{game.categoria}</p>
                <p className="game-platform">{game.plataforma}</p>
                <p className="game-description">{game.descripcion}</p>
                <div className="game-footer">
                  <span className="game-price">${game.precio}</span>
                  <span className="game-stock">
                    Stock: {game.stock}
                  </span>
                </div>
                <button className="add-to-cart-button">
                  Agregar al Carrito
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Store;
