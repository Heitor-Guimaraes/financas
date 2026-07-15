import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '../../components/Button/Button';
import { Input } from '../../components/Input/Input';
import { Card } from '../../components/Card/Card';
import './Login.css';

export const Login = () => {
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username.trim()) {
      setError('Por favor, digite seu nome.');
      return;
    }

    try {
      setError('');
      await login(username);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="login-container">
      <div className="login-brand">
        <div className="logo-icon-large">C</div>
        <h1>CapiCoin</h1>
        <p>O seu controle financeiro simples e direto.</p>
      </div>

      <Card className="login-card">
        <h2>Bem-vindo de volta!</h2>
        <p className="login-subtitle">Faça login para gerenciar suas finanças</p>
        
        <form onSubmit={handleSubmit}>
          <Input 
            label="Seu Nome" 
            id="username"
            placeholder="Ex: Heitor..."
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            error={error}
            disabled={loading}
          />
          <Button type="submit" variant="primary" style={{ width: '100%', marginTop: '1rem' }} disabled={loading}>
            {loading ? 'Entrando...' : 'Entrar na minha conta'}
          </Button>
        </form>
      </Card>
    </div>
  );
};
