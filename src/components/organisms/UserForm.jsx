/**
 * UserForm - Componente organismo
 * Formulario para crear/editar usuarios
 * 
 * @component
 */
import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { FormField } from '../molecules';
import { Button, Loader } from '../atoms';
import { ROLES } from '../../utils/constants';

const UserForm = ({ 
  onSubmit, 
  initialData = null,
  loading = false,
  onCancel,
  isEdit = false
}) => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    password: '',
    rol: 'CLIENTE',
  });
  
  const [errors, setErrors] = useState({});
  
  useEffect(() => {
    if (initialData) {
      setFormData({
        nombre: initialData.nombre || '',
        email: initialData.email || '',
        password: '',
        rol: initialData.rol || 'CLIENTE',
      });
    }
  }, [initialData]);
  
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
    
    if (!formData.nombre || formData.nombre.trim().length < 2) {
      newErrors.nombre = 'El nombre debe tener al menos 2 caracteres';
    }
    
    if (!formData.email) {
      newErrors.email = 'El email es requerido';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email inválido';
    }
    
    if (!isEdit || formData.password) {
      if (!formData.password) {
        newErrors.password = 'La contraseña es requerida';
      } else if (formData.password.length < 4) {
        newErrors.password = 'La contraseña debe tener al menos 4 caracteres';
      }
    }
    
    if (!formData.rol) {
      newErrors.rol = 'Selecciona un rol';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      const submitData = { ...formData };
      if (isEdit && !submitData.password) {
        delete submitData.password;
      }
      onSubmit(submitData);
    }
  };
  
  const roleOptions = ROLES.map(role => ({
    value: role.value,
    label: role.label
  }));
  
  return (
    <form className="organism-user-form" onSubmit={handleSubmit}>
      <FormField
        label="Nombre"
        type="text"
        name="nombre"
        value={formData.nombre}
        onChange={handleChange}
        error={errors.nombre}
        required
        disabled={loading}
      />
      
      <FormField
        label="Email"
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        error={errors.email}
        required
        disabled={loading}
      />
      
      <FormField
        label={isEdit ? 'Nueva Contraseña (dejar vacío para mantener)' : 'Contraseña'}
        type="password"
        name="password"
        value={formData.password}
        onChange={handleChange}
        error={errors.password}
        required={!isEdit}
        disabled={loading}
      />
      
      <FormField
        label="Rol"
        type="select"
        name="rol"
        value={formData.rol}
        onChange={handleChange}
        error={errors.rol}
        options={roleOptions}
        required
        disabled={loading}
      />
      
      <div className="organism-user-form__actions">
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
          {loading ? <Loader size="small" /> : (isEdit ? 'Actualizar Usuario' : 'Crear Usuario')}
        </Button>
      </div>
    </form>
  );
};

UserForm.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  initialData: PropTypes.object,
  loading: PropTypes.bool,
  onCancel: PropTypes.func,
  isEdit: PropTypes.bool,
};

export default UserForm;
