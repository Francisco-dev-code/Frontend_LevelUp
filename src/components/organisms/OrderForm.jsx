/**
 * OrderForm - Componente organismo
 * Formulario para crear pedidos
 * 
 * @component
 */
import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { FormField } from '../molecules';
import { Button, Loader } from '../atoms';

const OrderForm = ({ 
  games = [],
  onSubmit, 
  loading = false,
  onCancel 
}) => {
  const [formData, setFormData] = useState({
    juegoId: '',
    cantidad: '1',
    direccionEnvio: '',
  });
  
  const [errors, setErrors] = useState({});
  const [selectedGame, setSelectedGame] = useState(null);
  
  useEffect(() => {
    if (formData.juegoId) {
      const game = games.find(g => g.id === parseInt(formData.juegoId));
      setSelectedGame(game);
    } else {
      setSelectedGame(null);
    }
  }, [formData.juegoId, games]);
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };
  
  const validate = () => {
    const newErrors = {};
    
    if (!formData.juegoId) {
      newErrors.juegoId = 'Selecciona un juego';
    }
    
    const cantidad = parseInt(formData.cantidad);
    if (isNaN(cantidad) || cantidad < 1) {
      newErrors.cantidad = 'La cantidad debe ser al menos 1';
    } else if (selectedGame && cantidad > selectedGame.stock) {
      newErrors.cantidad = `Stock disponible: ${selectedGame.stock}`;
    }
    
    if (!formData.direccionEnvio || formData.direccionEnvio.trim().length < 10) {
      newErrors.direccionEnvio = 'La dirección debe tener al menos 10 caracteres';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({
        ...formData,
        juegoId: parseInt(formData.juegoId),
        cantidad: parseInt(formData.cantidad)
      });
    }
  };
  
  const gameOptions = games.map(game => ({
    value: game.id.toString(),
    label: `${game.nombre} - $${game.precio} (Stock: ${game.stock})`
  }));
  
  const calculateTotal = () => {
    if (selectedGame && formData.cantidad) {
      const cantidad = parseInt(formData.cantidad) || 0;
      return (selectedGame.precio * cantidad).toFixed(2);
    }
    return '0.00';
  };
  
  return (
    <form className="organism-order-form" onSubmit={handleSubmit}>
      <FormField
        label="Seleccionar Juego"
        type="select"
        name="juegoId"
        value={formData.juegoId}
        onChange={handleChange}
        error={errors.juegoId}
        options={gameOptions}
        placeholder="Elige un juego"
        required
        disabled={loading}
      />
      
      <FormField
        label="Cantidad"
        type="number"
        name="cantidad"
        value={formData.cantidad}
        onChange={handleChange}
        error={errors.cantidad}
        required
        disabled={loading || !formData.juegoId}
        min="1"
        max={selectedGame?.stock || 999}
      />
      
      {selectedGame && (
        <div className="organism-order-form__total">
          <strong>Total: ${calculateTotal()}</strong>
        </div>
      )}
      
      <FormField
        label="Dirección de Envío"
        type="textarea"
        name="direccionEnvio"
        value={formData.direccionEnvio}
        onChange={handleChange}
        error={errors.direccionEnvio}
        required
        disabled={loading}
        rows={3}
        placeholder="Calle, número, ciudad, código postal"
      />
      
      <div className="organism-order-form__actions">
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
          variant="success"
          disabled={loading}
        >
          {loading ? <Loader size="small" /> : 'Crear Pedido'}
        </Button>
      </div>
    </form>
  );
};

OrderForm.propTypes = {
  games: PropTypes.array.isRequired,
  onSubmit: PropTypes.func.isRequired,
  loading: PropTypes.bool,
  onCancel: PropTypes.func,
};

export default OrderForm;
