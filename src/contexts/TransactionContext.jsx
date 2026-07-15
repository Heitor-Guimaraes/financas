import { createContext, useState, useEffect, useContext } from 'react';
import { transactionService } from '../services/transactionService';
import { categoryService } from '../services/categoryService';

const TransactionContext = createContext({});

export const TransactionProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Compute summary automatically when transactions change
  const summary = transactions.reduce((acc, transaction) => {
    const amount = Number(transaction.amount);
    if (transaction.type === 'income') {
      acc.income += amount;
      acc.total += amount;
    } else {
      acc.expense += amount;
      acc.total -= amount;
    }
    return acc;
  }, { income: 0, expense: 0, total: 0 });

  const loadData = async () => {
    setLoading(true);
    try {
      const [loadedTransactions, loadedCategories] = await Promise.all([
        transactionService.getTransactions(),
        categoryService.getCategories()
      ]);
      setTransactions(loadedTransactions);
      setCategories(loadedCategories);
    } catch (error) {
      console.error('Failed to load data', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const addTransaction = async (transaction) => {
    const newTx = await transactionService.addTransaction(transaction);
    setTransactions(prev => [newTx, ...prev].sort((a, b) => new Date(b.date) - new Date(a.date)));
  };

  const updateTransaction = async (id, data) => {
    const updatedTx = await transactionService.updateTransaction(id, data);
    setTransactions(prev => prev.map(t => t.id === id ? updatedTx : t).sort((a, b) => new Date(b.date) - new Date(a.date)));
  };

  const deleteTransaction = async (id) => {
    await transactionService.deleteTransaction(id);
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const addCategory = async (category) => {
    const newCat = await categoryService.addCategory(category);
    setCategories(prev => [...prev, newCat]);
  };

  return (
    <TransactionContext.Provider value={{
      transactions,
      categories,
      summary,
      loading,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      addCategory,
      refreshData: loadData
    }}>
      {children}
    </TransactionContext.Provider>
  );
};

export const useTransactions = () => useContext(TransactionContext);
