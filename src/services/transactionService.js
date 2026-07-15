import { getStorage, setStorage, delay } from './storage';

const TRANSACTIONS_KEY = '@CapiCoin:transactions';

export const transactionService = {
  async getTransactions() {
    await delay(300);
    return getStorage(TRANSACTIONS_KEY, []);
  },

  async addTransaction(transaction) {
    await delay(400);
    const transactions = await this.getTransactions();
    const newTransaction = {
      ...transaction,
      id: `tx_${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    
    // Sort descending by date
    const updated = [...transactions, newTransaction].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
    
    setStorage(TRANSACTIONS_KEY, updated);
    return newTransaction;
  },

  async updateTransaction(id, updatedData) {
    await delay(400);
    const transactions = await this.getTransactions();
    const index = transactions.findIndex(t => t.id === id);
    
    if (index === -1) throw new Error('Transação não encontrada');
    
    transactions[index] = { ...transactions[index], ...updatedData };
    
    const updated = [...transactions].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
    
    setStorage(TRANSACTIONS_KEY, updated);
    return transactions[index];
  },

  async deleteTransaction(id) {
    await delay(300);
    const transactions = await this.getTransactions();
    const updated = transactions.filter(t => t.id !== id);
    setStorage(TRANSACTIONS_KEY, updated);
    return true;
  }
};
