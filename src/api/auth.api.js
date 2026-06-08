import api from './axiosInstance';

export const authApi = {
  /**
   * POST /api/auth/register
   * @param {{ firstName, lastName, email, password }} data
   * @returns {Promise<{ token, email, firstName, lastName, role }>}
   */
  register: (data) => api.post('/api/auth/register', data),

  /**
   * POST /api/auth/login
   * @param {{ email, password }} data
   * @returns {Promise<{ token, email, firstName, lastName, role }>}
   */
  login: (data) => api.post('/api/auth/login', data),

  /**
   * DELETE /api/auth/account
   * Zahtijeva JWT token (autoriziran korisnik)
   */
  deleteAccount: () => api.delete('/api/auth/account'),
};
