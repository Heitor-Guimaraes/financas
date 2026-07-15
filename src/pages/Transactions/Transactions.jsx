import { useState } from 'react';
import { Header } from '../../components/Header/Header';
import { Sidebar } from '../../components/Sidebar/Sidebar';
import { Card } from '../../components/Card/Card';
import { Button } from '../../components/Button/Button';
import { Input, Select } from '../../components/Input/Input';
import { Modal } from '../../components/Modal/Modal';
import { useTransactions } from '../../contexts/TransactionContext';
import './Transactions.css';

export const Transactions = () => {
  const { transactions, categories, addTransaction, deleteTransaction, addCategory } = useTransactions();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [txToDelete, setTxToDelete] = useState(null);
  
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    type: 'expense',
    categoryId: '',
    paymentMethod: 'pix',
    date: new Date().toISOString().split('T')[0]
  });

  const handleSave = async (e) => {
    e.preventDefault();
    await addTransaction(formData);
    setIsModalOpen(false);
    setFormData({
      description: '', amount: '', type: 'expense', categoryId: '', paymentMethod: 'pix', date: new Date().toISOString().split('T')[0]
    });
  };

  const confirmDelete = (tx) => {
    setTxToDelete(tx);
    setDeleteConfirmOpen(true);
  };

  const handleDelete = async () => {
    if (txToDelete) {
      await deleteTransaction(txToDelete.id);
      setDeleteConfirmOpen(false);
      setTxToDelete(null);
    }
  };

  return (
    <div className="layout">
      <Sidebar />
      <main className="main-content">
        <Header title="Lançamentos" />
        
        <div className="transactions-content">
          <div className="actions-bar">
            <Button variant="primary" onClick={() => setIsModalOpen(true)}>+ Novo Lançamento</Button>
          </div>

          <Card className="table-card">
            <table className="tx-table">
              <thead>
                <tr>
                  <th>Descrição</th>
                  <th>Categoria</th>
                  <th>Data</th>
                  <th>Pagamento</th>
                  <th className="align-right">Valor</th>
                  <th className="align-center">Ações</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map(tx => {
                  const cat = categories.find(c => c.id === tx.categoryId);
                  const isIncome = tx.type === 'income';
                  
                  return (
                    <tr key={tx.id}>
                      <td className="tx-desc">{tx.description}</td>
                      <td>
                        <span className="cat-badge" style={{ backgroundColor: cat?.color + '20', color: cat?.color }}>
                          {cat?.name || 'Geral'}
                        </span>
                      </td>
                      <td className="tx-date">{new Date(tx.date).toLocaleDateString()}</td>
                      <td className="tx-method" style={{textTransform: 'capitalize'}}>{tx.paymentMethod}</td>
                      <td className={`align-right tx-amount ${isIncome ? 'income' : 'expense'}`}>
                        {isIncome ? '+' : '-'} R$ {Number(tx.amount).toFixed(2)}
                      </td>
                      <td className="align-center">
                        <button className="icon-btn delete" onClick={() => confirmDelete(tx)}>🗑️</button>
                      </td>
                    </tr>
                  );
                })}
                {transactions.length === 0 && (
                  <tr>
                    <td colSpan="6" className="empty-state">Nenhum lançamento encontrado.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </Card>
        </div>
      </main>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title="Novo Lançamento"
        onConfirm={handleSave}
        confirmText="Salvar"
      >
        <form id="txForm" onSubmit={handleSave}>
          <Input label="Descrição" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} required />
          <Input label="Valor (R$)" type="number" step="0.01" value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} required />
          <Input label="Data" type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} required />
          
          <Select label="Tipo" value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}>
            <option value="expense">Despesa</option>
            <option value="income">Receita</option>
          </Select>

          <Select label="Categoria" value={formData.categoryId} onChange={e => setFormData({...formData, categoryId: e.target.value})} required>
            <option value="">Selecione...</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </Select>

          <Select label="Forma de Pagamento" value={formData.paymentMethod} onChange={e => setFormData({...formData, paymentMethod: e.target.value})}>
            <option value="pix">PIX</option>
            <option value="credit">Cartão de Crédito</option>
            <option value="debit">Cartão de Débito</option>
            <option value="money">Dinheiro</option>
            <option value="boleto">Boleto</option>
          </Select>
        </form>
      </Modal>

      <Modal
        isOpen={deleteConfirmOpen}
        onClose={() => setDeleteConfirmOpen(false)}
        title="Confirmar Exclusão"
        onConfirm={handleDelete}
        confirmText="Excluir"
      >
        <p>Tem certeza que deseja excluir o lançamento <strong>{txToDelete?.description}</strong>?</p>
        <p>Essa ação não pode ser desfeita.</p>
      </Modal>
    </div>
  );
};
