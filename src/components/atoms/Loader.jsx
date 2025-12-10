/**
 * Loader - Componente átomo
 * Indicador de carga animado
 * 
 * @component
 * @example
 * <Loader />
 * <Loader size="large" text="Loading data..." />
 */
import React from 'react';
import PropTypes from 'prop-types';

const Loader = ({ 
  size = 'medium',
  text,
  fullScreen = false,
  ...props 
}) => {
  const baseClass = 'atom-loader';
  const sizeClass = `${baseClass}--${size}`;
  const containerClass = fullScreen ? `${baseClass}-container--fullscreen` : `${baseClass}-container`;
  
  return (
    <div className={containerClass} {...props}>
      <div className={`${baseClass} ${sizeClass}`}>
        <div className={`${baseClass}__spinner`}></div>
      </div>
      {text && <p className={`${baseClass}__text`}>{text}</p>}
    </div>
  );
};

Loader.propTypes = {
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  text: PropTypes.string,
  fullScreen: PropTypes.bool,
};

export default Loader;
