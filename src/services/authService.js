import { getStorage, setStorage, removeStorage, delay } from './storage';

const AUTH_KEY = '@CapiCoin:user';

export const authService = {
  async login(username) {
    await delay(500); // Simulate network request
    if (!username || username.trim() === '') {
      throw new Error('Nome de usuário é obrigatório');
    }
    const user = { id: Date.now().toString(), name: username };
    setStorage(AUTH_KEY, user);
    return user;
  },

  async logout() {
    await delay();
    removeStorage(AUTH_KEY);
    return true;
  },

  async getUser() {
    await delay(200);
    return getStorage(AUTH_KEY);
  }
};
