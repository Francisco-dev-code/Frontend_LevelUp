/**
 * FormField - Componente molécula
 * Campo de formulario completo con label, input y mensaje de error
 * 
 * @component
 * @example
 * <FormField 
 *   label="Email" 
 *   type="email" 
 *   value={email} 
 *   onChange={handleChange}
 *   error={errors.email}
 *   required
 * />
 */
import React from 'react';
import PropTypes from 'prop-types';
import { Label, Input, Textarea, Select } from '../atoms';

const FormField = ({ 
  label,
  type = 'text',
  value,
  onChange,
  error,
  required = false,
  placeholder,
  disabled = false,
  name,
  id,
  rows,
  options,
  ...props 
}) => {
  const fieldId = id || name || label?.toLowerCase().replace(/\s+/g, '-');
  
  const renderInput = () => {
    if (type === 'textarea') {
      return (
        <Textarea
          id={fieldId}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          rows={rows}
          error={error}
          {...props}
        />
      );
    }
    
    if (type === 'select') {
      return (
        <Select
          id={fieldId}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          options={options}
          error={error}
          {...props}
        />
      );
    }
    
    return (
      <Input
        type={type}
        id={fieldId}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        error={error}
        {...props}
      />
    );
  };
  
  return (
    <div className="molecule-form-field">
      {label && (
        <Label htmlFor={fieldId} required={required}>
          {label}
        </Label>
      )}
      {renderInput()}
      {error && <span className="molecule-form-field__error">{error}</span>}
    </div>
  );
};

FormField.propTypes = {
  label: PropTypes.string,
  type: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onChange: PropTypes.func.isRequired,
  error: PropTypes.string,
  required: PropTypes.bool,
  placeholder: PropTypes.string,
  disabled: PropTypes.bool,
  name: PropTypes.string,
  id: PropTypes.string,
  rows: PropTypes.number,
  options: PropTypes.array,
};

export default FormField;
