import './Modal.css';
import { Button } from '../Button/Button';

export const Modal = ({ isOpen, onClose, title, children, onConfirm, confirmText = 'Confirmar' }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{title}</h3>
          <button className="modal-close" onClick={onClose}>&times;</button>
        </div>
        <div className="modal-body">
          {children}
        </div>
        <div className="modal-footer">
          <Button variant="secondary" onClick={onClose}>Cancelar</Button>
          {onConfirm && <Button variant="primary" onClick={onConfirm}>{confirmText}</Button>}
        </div>
      </div>
    </div>
  );
};
