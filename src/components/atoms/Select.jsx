/**
 * Select - Componente átomo
 * Campo de selección dropdown
 * 
 * @component
 * @example
 * <Select value={value} onChange={handleChange} options={options} />
 */
import React from 'react';
import PropTypes from 'prop-types';

const Select = ({ 
  value,
  onChange,
  options = [],
  placeholder = 'Seleccionar',
  disabled = false,
  error,
  name,
  id,
  required = false,
  ...props 
}) => {
  const baseClass = 'atom-select';
  const errorClass = error ? `${baseClass}--error` : '';
  
  return (
    <select
      id={id}
      name={name}
      value={value}
      onChange={onChange}
      disabled={disabled}
      required={required}
      className={`${baseClass} ${errorClass}`}
      {...props}
    >
      <option value="">{placeholder}</option>
      {options.map((option, index) => (
        <option key={index} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

Select.propTypes = {
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onChange: PropTypes.func.isRequired,
  options: PropTypes.arrayOf(PropTypes.shape({
    value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    label: PropTypes.string.isRequired,
  })),
  placeholder: PropTypes.string,
  disabled: PropTypes.bool,
  error: PropTypes.string,
  name: PropTypes.string,
  id: PropTypes.string,
  required: PropTypes.bool,
};

export default Select;
