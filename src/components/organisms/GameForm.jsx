/**
 * GameForm - Componente organismo
 * Formulario para crear/editar videojuegos
 * 
 * @component
 */
import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { FormField } from '../molecules';
import { Button, Loader } from '../atoms';
import { GAME_CATEGORIES, GAME_PLATFORMS } from '../../utils/constants';

const GameForm = ({ 
  onSubmit, 
  initialData = null,
  loading = false,
  onCancel 
}) => {
  const [formData, setFormData] = useState({
    nombre: '',
    categoria: '',
    plataforma: '',
    descripcion: '',
    precio: '',
    stock: '',
  });
  
  const [errors, setErrors] = useState({});
  
  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Limpiar error
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };
  
  const validate = () => {
    const newErrors = {};
    
    if (!formData.nombre || formData.nombre.trim().length < 2) {
      newErrors.nombre = 'El nombre debe tener al menos 2 caracteres';
    }
    
    if (!formData.categoria) {
      newErrors.categoria = 'Selecciona una categoría';
    }
    
    if (!formData.plataforma) {
      newErrors.plataforma = 'Selecciona una plataforma';
    }
    
    const precio = parseFloat(formData.precio);
    if (isNaN(precio) || precio <= 0) {
      newErrors.precio = 'El precio debe ser mayor a 0';
    }
    
    const stock = parseInt(formData.stock);
    if (isNaN(stock) || stock < 0) {
      newErrors.stock = 'El stock debe ser 0 o mayor';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({
        ...formData,
        precio: parseFloat(formData.precio),
        stock: parseInt(formData.stock)
      });
    }
  };
  
  return (
    <form className="organism-game-form" onSubmit={handleSubmit}>
      <FormField
        label="Nombre del Juego"
        type="text"
        name="nombre"
        value={formData.nombre}
        onChange={handleChange}
        error={errors.nombre}
        required
        disabled={loading}
      />
      
      <FormField
        label="Categoría"
        type="select"
        name="categoria"
        value={formData.categoria}
        onChange={handleChange}
        error={errors.categoria}
        options={GAME_CATEGORIES}
        placeholder="Selecciona categoría"
        required
        disabled={loading}
      />
      
      <FormField
        label="Plataforma"
        type="select"
        name="plataforma"
        value={formData.plataforma}
        onChange={handleChange}
        error={errors.plataforma}
        options={GAME_PLATFORMS}
        placeholder="Selecciona plataforma"
        required
        disabled={loading}
      />
      
      <FormField
        label="Descripción"
        type="textarea"
        name="descripcion"
        value={formData.descripcion}
        onChange={handleChange}
        error={errors.descripcion}
        rows={4}
        disabled={loading}
      />
      
      <div className="organism-game-form__row">
        <FormField
          label="Precio"
          type="number"
          name="precio"
          value={formData.precio}
          onChange={handleChange}
          error={errors.precio}
          required
          disabled={loading}
          min="0"
          step="0.01"
        />
        
        <FormField
          label="Stock"
          type="number"
          name="stock"
          value={formData.stock}
          onChange={handleChange}
          error={errors.stock}
          required
          disabled={loading}
          min="0"
        />
      </div>
      
      <div className="organism-game-form__actions">
        {onCancel && (
          <Button 
            type="button" 
            variant="secondary"
            onClick={onCancel}
            disabled={loading}
          >
            Cancelar
          </Button>
        )}
        <Button 
          type="submit" 
          variant="primary"
          disabled={loading}
        >
          {loading ? <Loader size="small" /> : (initialData ? 'Actualizar' : 'Crear Juego')}
        </Button>
      </div>
    </form>
  );
};

GameForm.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  initialData: PropTypes.object,
  loading: PropTypes.bool,
  onCancel: PropTypes.func,
};

export default GameForm;
