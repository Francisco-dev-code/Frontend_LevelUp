import React, { useState, useEffect } from 'react';
import { getAvailableGames } from '../services/gameService';
import { GAME_CATEGORIES } from '../utils/constants';
import { GameGrid } from '../components/organisms';
import { SearchBar } from '../components/molecules';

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

  const handleAddToCart = (game) => {
    alert(`${game.nombre} agregado al carrito`);
  };

  const categoryOptions = Object.entries(GAME_CATEGORIES).map(([key, value]) => ({
    value: key,
    label: value
  }));

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="store-container">
      <div className="store-header">
        <h1>🎮 Tienda de Videojuegos</h1>
        <p>Encuentra los mejores juegos para tu plataforma favorita</p>
      </div>

      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        categories={categoryOptions}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        placeholder="Buscar videojuegos..."
      />

      <GameGrid
        games={filteredGames}
        onAddToCart={handleAddToCart}
        loading={loading}
        emptyMessage="No se encontraron videojuegos"
      />
    </div>
  );
};

export default Store;
