/**
 * Label - Componente átomo
 * Etiqueta para campos de formulario
 * 
 * @component
 * @example
 * <Label htmlFor="email" required>Email</Label>
 */
import React from 'react';
import PropTypes from 'prop-types';

const Label = ({ 
  children, 
  htmlFor, 
  required = false,
  ...props 
}) => {
  return (
    <label
      htmlFor={htmlFor}
      className="atom-label"
      {...props}
    >
      {children}
      {required && <span className="atom-label__required"> *</span>}
    </label>
  );
};

Label.propTypes = {
  children: PropTypes.node.isRequired,
  htmlFor: PropTypes.string,
  required: PropTypes.bool,
};

export default Label;
