import { useAuth } from '../../contexts/AuthContext';
import './Header.css';

export const Header = ({ title }) => {
  const { user } = useAuth();

  return (
    <header className="header">
      <div className="header-title">
        <h1>{title}</h1>
      </div>
      <div className="header-actions">
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input type="text" placeholder="Buscar..." />
        </div>
        <div className="user-profile">
          <div className="avatar">
            {user?.name?.charAt(0).toUpperCase() || 'U'}
          </div>
          <span className="user-name">{user?.name || 'Usuário'}</span>
        </div>
      </div>
    </header>
  );
};
