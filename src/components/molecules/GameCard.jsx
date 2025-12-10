/**
 * GameCard - Componente molécula
 * Tarjeta para mostrar información de un videojuego
 * 
 * @component
 * @example
 * <GameCard 
 *   game={game} 
 *   onAddToCart={handleAddToCart}
 * />
 */
import React from 'react';
import PropTypes from 'prop-types';
import { Button, Badge } from '../atoms';

const GameCard = ({ 
  game,
  onAddToCart,
  showAddButton = true,
  ...props 
}) => {
  const { nombre, categoria, plataforma, descripcion, precio, stock } = game;
  
  return (
    <div className="molecule-game-card" {...props}>
      <div className="molecule-game-card__image">
        <span className="molecule-game-card__icon">🎮</span>
      </div>
      <div className="molecule-game-card__content">
        <h3 className="molecule-game-card__title">{nombre}</h3>
        <Badge variant="primary" size="small">{categoria}</Badge>
        <p className="molecule-game-card__platform">{plataforma}</p>
        {descripcion && (
          <p className="molecule-game-card__description">{descripcion}</p>
        )}
        <div className="molecule-game-card__footer">
          <span className="molecule-game-card__price">${precio}</span>
          <span className="molecule-game-card__stock">Stock: {stock}</span>
        </div>
        {showAddButton && (
          <Button 
            variant="primary" 
            fullWidth 
            onClick={() => onAddToCart(game)}
            disabled={stock === 0}
          >
            {stock === 0 ? 'Sin Stock' : 'Agregar al Carrito'}
          </Button>
        )}
      </div>
    </div>
  );
};

GameCard.propTypes = {
  game: PropTypes.shape({
    id: PropTypes.number,
    nombre: PropTypes.string.isRequired,
    categoria: PropTypes.string,
    plataforma: PropTypes.string,
    descripcion: PropTypes.string,
    precio: PropTypes.number.isRequired,
    stock: PropTypes.number.isRequired,
  }).isRequired,
  onAddToCart: PropTypes.func,
  showAddButton: PropTypes.bool,
};

export default GameCard;
