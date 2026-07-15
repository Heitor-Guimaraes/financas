import { getStorage, setStorage, delay } from './storage';

const CATEGORY_KEY = '@CapiCoin:categories';

const initialCategories = [
  { id: 'cat_1', name: 'Alimentação', color: '#10b981' },
  { id: 'cat_2', name: 'Transporte', color: '#3b82f6' },
  { id: 'cat_3', name: 'Moradia', color: '#8b5cf6' },
  { id: 'cat_4', name: 'Saúde', color: '#ef4444' },
  { id: 'cat_5', name: 'Educação', color: '#f59e0b' },
  { id: 'cat_6', name: 'Investimentos', color: '#0ca970' },
  { id: 'cat_7', name: 'Salário', color: '#14b8a6' },
  { id: 'cat_8', name: 'Compras', color: '#ec4899' },
];

export const categoryService = {
  async getCategories() {
    await delay(200);
    const categories = getStorage(CATEGORY_KEY);
    if (!categories) {
      setStorage(CATEGORY_KEY, initialCategories);
      return initialCategories;
    }
    return categories;
  },

  async addCategory(category) {
    await delay(300);
    const categories = await this.getCategories();
    const newCategory = {
      ...category,
      id: `cat_${Date.now()}`
    };
    const updated = [...categories, newCategory];
    setStorage(CATEGORY_KEY, updated);
    return newCategory;
  }
};
