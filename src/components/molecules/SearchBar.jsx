/**
 * SearchBar - Componente molécula
 * Barra de búsqueda con filtros por categoría
 * 
 * @component
 * @example
 * <SearchBar 
 *   searchTerm={searchTerm}
 *   onSearchChange={handleSearch}
 *   categories={categories}
 *   selectedCategory={category}
 *   onCategoryChange={handleCategoryChange}
 * />
 */
import React from 'react';
import PropTypes from 'prop-types';
import { Input, Button } from '../atoms';

const SearchBar = ({ 
  searchTerm,
  onSearchChange,
  categories = [],
  selectedCategory,
  onCategoryChange,
  placeholder = 'Buscar...',
  ...props 
}) => {
  return (
    <div className="molecule-search-bar" {...props}>
      <div className="molecule-search-bar__input">
        <Input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={placeholder}
        />
      </div>
      {categories.length > 0 && (
        <div className="molecule-search-bar__filters">
          <Button
            variant={selectedCategory === 'TODOS' ? 'primary' : 'secondary'}
            size="small"
            onClick={() => onCategoryChange('TODOS')}
          >
            Todos
          </Button>
          {categories.map((category) => (
            <Button
              key={category.value}
              variant={selectedCategory === category.value ? 'primary' : 'secondary'}
              size="small"
              onClick={() => onCategoryChange(category.value)}
            >
              {category.label}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
};

SearchBar.propTypes = {
  searchTerm: PropTypes.string.isRequired,
  onSearchChange: PropTypes.func.isRequired,
  categories: PropTypes.arrayOf(PropTypes.shape({
    value: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
  })),
  selectedCategory: PropTypes.string,
  onCategoryChange: PropTypes.func,
  placeholder: PropTypes.string,
};

export default SearchBar;
