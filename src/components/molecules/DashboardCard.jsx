/**
 * DashboardCard - Componente molécula
 * Tarjeta del dashboard con icono, título, descripción y link
 * 
 * @component
 * @example
 * <DashboardCard 
 *   icon="🎮" 
 *   title="Catálogo" 
 *   description="Ver juegos"
 *   linkTo="/games"
 *   linkText="Ir a Catálogo"
 * />
 */
import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

const DashboardCard = ({ 
  icon,
  title,
  description,
  linkTo,
  linkText = 'Ver más',
  ...props 
}) => {
  return (
    <div className="molecule-dashboard-card" {...props}>
      {icon && <div className="molecule-dashboard-card__icon">{icon}</div>}
      <h3 className="molecule-dashboard-card__title">{title}</h3>
      <p className="molecule-dashboard-card__description">{description}</p>
      {linkTo && (
        <Link to={linkTo} className="molecule-dashboard-card__link">
          {linkText}
        </Link>
      )}
    </div>
  );
};

DashboardCard.propTypes = {
  icon: PropTypes.node,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  linkTo: PropTypes.string,
  linkText: PropTypes.string,
};

export default DashboardCard;
