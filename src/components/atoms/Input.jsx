/**
 * Input - Componente átomo
 * Campo de entrada reutilizable con diferentes tipos
 * 
 * @component
 * @example
 * <Input type="text" value={value} onChange={handleChange} />
 * <Input type="email" placeholder="Email" error="Invalid email" />
 */
import React from 'react';
import PropTypes from 'prop-types';

const Input = ({ 
  type = 'text',
  value,
  onChange,
  placeholder,
  disabled = false,
  error,
  name,
  id,
  required = false,
  ...props 
}) => {
  const baseClass = 'atom-input';
  const errorClass = error ? `${baseClass}--error` : '';
  
  return (
    <input
      type={type}
      id={id}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      disabled={disabled}
      required={required}
      className={`${baseClass} ${errorClass}`}
      {...props}
    />
  );
};

Input.propTypes = {
  type: PropTypes.oneOf(['text', 'email', 'password', 'number', 'tel', 'date', 'time']),
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
  disabled: PropTypes.bool,
  error: PropTypes.string,
  name: PropTypes.string,
  id: PropTypes.string,
  required: PropTypes.bool,
};

export default Input;
