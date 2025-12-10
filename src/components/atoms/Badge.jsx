/**
 * Badge - Componente átomo
 * Insignia para mostrar estados o categorías
 * 
 * @component
 * @example
 * <Badge variant="success">Active</Badge>
 * <Badge variant="danger">Cancelled</Badge>
 */
import React from 'react';
import PropTypes from 'prop-types';

const Badge = ({ 
  children, 
  variant = 'default',
  size = 'medium',
  ...props 
}) => {
  const baseClass = 'atom-badge';
  const variantClass = `${baseClass}--${variant}`;
  const sizeClass = `${baseClass}--${size}`;
  
  return (
    <span
      className={`${baseClass} ${variantClass} ${sizeClass}`}
      {...props}
    >
      {children}
    </span>
  );
};

Badge.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['default', 'primary', 'success', 'danger', 'warning', 'info']),
  size: PropTypes.oneOf(['small', 'medium', 'large']),
};

export default Badge;
