/**
 * Modal - Componente molécula
 * Modal reutilizable con overlay
 * 
 * @component
 * @example
 * <Modal 
 *   isOpen={isOpen} 
 *   onClose={handleClose}
 *   title="Modal Title"
 * >
 *   <p>Modal content</p>
 * </Modal>
 */
import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import { Button } from '../atoms';

const Modal = ({ 
  isOpen,
  onClose,
  title,
  children,
  footer,
  size = 'medium',
  ...props 
}) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);
  
  if (!isOpen) return null;
  
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };
  
  const baseClass = 'molecule-modal';
  const sizeClass = `${baseClass}__content--${size}`;
  
  return (
    <div className={`${baseClass}__overlay`} onClick={handleOverlayClick} {...props}>
      <div className={`${baseClass}__content ${sizeClass}`}>
        {title && (
          <div className={`${baseClass}__header`}>
            <h2 className={`${baseClass}__title`}>{title}</h2>
            <button 
              className={`${baseClass}__close`}
              onClick={onClose}
              aria-label="Cerrar"
            >
              ✕
            </button>
          </div>
        )}
        <div className={`${baseClass}__body`}>
          {children}
        </div>
        {footer && (
          <div className={`${baseClass}__footer`}>
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};

Modal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  title: PropTypes.string,
  children: PropTypes.node.isRequired,
  footer: PropTypes.node,
  size: PropTypes.oneOf(['small', 'medium', 'large']),
};

export default Modal;
