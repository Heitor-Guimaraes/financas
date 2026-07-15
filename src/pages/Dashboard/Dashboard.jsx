import { Header } from '../../components/Header/Header';
import { Sidebar } from '../../components/Sidebar/Sidebar';
import { Card } from '../../components/Card/Card';
import { useTransactions } from '../../contexts/TransactionContext';
import './Dashboard.css';

export const Dashboard = () => {
  const { summary, loading } = useTransactions();

  if (loading) return <div>Carregando painel...</div>;

  return (
    <div className="layout">
      <Sidebar />
      <main className="main-content">
        <Header title="Dashboard" />
        <div className="dashboard-content">
          <div className="summary-cards">
            <Card className="summary-card bg-primary text-white">
              <h3>Saldo Atual</h3>
              <p className="summary-value">R$ {summary.total.toFixed(2)}</p>
              <div className="card-footer">
                <span>08/25</span>
                <span>**** 8945</span>
              </div>
            </Card>
            
            <div className="summary-column">
              <Card className="summary-card small-card">
                <div className="card-row">
                  <div>
                    <h3>Receitas</h3>
                    <p className="summary-value">R$ {summary.income.toFixed(2)}</p>
                  </div>
                  <div className="trend positive">📈 +12%</div>
                </div>
              </Card>
              <Card className="summary-card small-card">
                <div className="card-row">
                  <div>
                    <h3>Despesas</h3>
                    <p className="summary-value">R$ {summary.expense.toFixed(2)}</p>
                  </div>
                  <div className="trend negative">📉 -24%</div>
                </div>
              </Card>
            </div>
          </div>

          <div className="charts-area">
            <Card className="chart-card">
              <div className="chart-header">
                <h3>Distribuição de Ativos</h3>
                <button className="text-btn">View Report &rarr;</button>
              </div>
              <div className="chart-placeholder">
                <div className="pie-chart-mock"></div>
                <ul className="legend">
                  <li><span className="dot" style={{backgroundColor: '#3b82f6'}}></span> Alimentação</li>
                  <li><span className="dot" style={{backgroundColor: '#10b981'}}></span> Transporte</li>
                  <li><span className="dot" style={{backgroundColor: '#f59e0b'}}></span> Moradia</li>
                </ul>
              </div>
            </Card>

            <Card className="chart-card">
              <div className="chart-header">
                <h3>Distribuição de Gastos</h3>
                <button className="text-btn">View Report &rarr;</button>
              </div>
              <div className="bar-chart-mock">
                <div className="bar-group"><div className="bar" style={{height: '100%'}}></div><span>Casa</span></div>
                <div className="bar-group"><div className="bar" style={{height: '80%'}}></div><span>Transp</span></div>
                <div className="bar-group"><div className="bar" style={{height: '60%'}}></div><span>Comida</span></div>
                <div className="bar-group"><div className="bar" style={{height: '40%'}}></div><span>Lazer</span></div>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};
