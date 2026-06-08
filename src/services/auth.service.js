import { mockUser } from './mock-data';

export const AuthService = {
  // Mock login - accepts different emails for different roles
  login: async (email, password) => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    if (!email || !password) {
      throw new Error('Email i lozinka su obavezni');
    }

    // Determine role based on email
    let role = 'PARTICIPANT';
    if (email.includes('organizer')) role = 'ORGANIZER';
    if (email.includes('admin')) role = 'ADMIN';

    // Mock successful login
    return {
      token: `mock_token_${Date.now()}`,
      user: {
        ...mockUser,
        email: email,
        role: role,
        firstName: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1)
      }
    };
  },

  // Mock register
  register: async (firstName, lastName, email, password) => {
    await new Promise(resolve => setTimeout(resolve, 500));

    if (!firstName || !lastName || !email || !password) {
      throw new Error('Sva polja su obavezna');
    }

    if (password.length < 6) {
      throw new Error('Lozinka mora biti najmanje 6 znakova');
    }

    return {
      success: true,
      message: 'Registracija uspješna! Možete se sada prijaviti.'
    };
  },

  // Mock logout
  logout: () => {
    return { success: true };
  },

  // Verify token
  verifyToken: (token) => {
    return token && token.startsWith('mock_token_');
  }
};

export default AuthService;
