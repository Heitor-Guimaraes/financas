import { NavLink } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './Sidebar.css';

export const Sidebar = () => {
  const { logout } = useAuth();

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">C</div>
        <h2>CapiCoin</h2>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-group">
          <p className="nav-group-title">Menu</p>
          <ul>
            <li>
              <NavLink to="/dashboard" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                <span className="icon">📊</span>
                Visão Geral
              </NavLink>
            </li>
            <li>
              <NavLink to="/transactions" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                <span className="icon">💸</span>
                Lançamentos
              </NavLink>
            </li>
          </ul>
        </div>
      </nav>

      <div className="sidebar-footer">
        <button onClick={logout} className="nav-link logout-btn">
          <span className="icon">🚪</span>
          Sair
        </button>
      </div>
    </aside>
  );
};
