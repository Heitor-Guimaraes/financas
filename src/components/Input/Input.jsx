import './Input.css';

export const Input = ({ label, id, error, className = '', ...props }) => {
  return (
    <div className={`input-group ${className}`}>
      {label && <label htmlFor={id} className="input-label">{label}</label>}
      <input id={id} className={`input-field ${error ? 'input-error' : ''}`} {...props} />
      {error && <span className="input-error-text">{error}</span>}
    </div>
  );
};

export const Select = ({ label, id, error, children, className = '', ...props }) => {
  return (
    <div className={`input-group ${className}`}>
      {label && <label htmlFor={id} className="input-label">{label}</label>}
      <select id={id} className={`input-field ${error ? 'input-error' : ''}`} {...props}>
        {children}
      </select>
      {error && <span className="input-error-text">{error}</span>}
    </div>
  );
};
