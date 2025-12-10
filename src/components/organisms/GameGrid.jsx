/**
 * GameGrid - Componente organismo
 * Grid de tarjetas de videojuegos
 * 
 * @component
 */
import React from 'react';
import PropTypes from 'prop-types';
import { GameCard } from '../molecules';
import { Loader } from '../atoms';

const GameGrid = ({ 
  games = [],
  onAddToCart,
  loading = false,
  emptyMessage = 'No hay juegos disponibles'
}) => {
  if (loading) {
    return (
      <div className="organism-game-grid organism-game-grid--loading">
        <Loader size="large" />
      </div>
    );
  }
  
  if (games.length === 0) {
    return (
      <div className="organism-game-grid organism-game-grid--empty">
        <p>{emptyMessage}</p>
      </div>
    );
  }
  
  return (
    <div className="organism-game-grid">
      {games.map((game) => (
        <GameCard 
          key={game.id} 
          game={game} 
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
};

GameGrid.propTypes = {
  games: PropTypes.arrayOf(PropTypes.object).isRequired,
  onAddToCart: PropTypes.func,
  loading: PropTypes.bool,
  emptyMessage: PropTypes.string,
};

export default GameGrid;
