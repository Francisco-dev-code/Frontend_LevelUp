/**
 * Textarea - Componente átomo
 * Área de texto multilínea
 * 
 * @component
 * @example
 * <Textarea value={value} onChange={handleChange} rows={4} />
 */
import React from 'react';
import PropTypes from 'prop-types';

const Textarea = ({ 
  value,
  onChange,
  placeholder,
  disabled = false,
  error,
  name,
  id,
  required = false,
  rows = 3,
  ...props 
}) => {
  const baseClass = 'atom-textarea';
  const errorClass = error ? `${baseClass}--error` : '';
  
  return (
    <textarea
      id={id}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      disabled={disabled}
      required={required}
      rows={rows}
      className={`${baseClass} ${errorClass}`}
      {...props}
    />
  );
};

Textarea.propTypes = {
  value: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
  disabled: PropTypes.bool,
  error: PropTypes.string,
  name: PropTypes.string,
  id: PropTypes.string,
  required: PropTypes.bool,
  rows: PropTypes.number,
};

export default Textarea;
