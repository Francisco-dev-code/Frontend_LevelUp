/**
 * StatCard - Componente molécula
 * Tarjeta para mostrar estadísticas o métricas
 * 
 * @component
 * @example
 * <StatCard 
 *   title="Total Ventas" 
 *   value="$45,000" 
 *   icon="💰"
 * />
 */
import React from 'react';
import PropTypes from 'prop-types';

const StatCard = ({ 
  title,
  value,
  icon,
  variant = 'default',
  ...props 
}) => {
  const baseClass = 'molecule-stat-card';
  const variantClass = `${baseClass}--${variant}`;
  
  return (
    <div className={`${baseClass} ${variantClass}`} {...props}>
      {icon && <div className={`${baseClass}__icon`}>{icon}</div>}
      <div className={`${baseClass}__content`}>
        <h3 className={`${baseClass}__title`}>{title}</h3>
        <p className={`${baseClass}__value`}>{value}</p>
      </div>
    </div>
  );
};

StatCard.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  icon: PropTypes.node,
  variant: PropTypes.oneOf(['default', 'primary', 'success', 'danger', 'warning']),
};

export default StatCard;
