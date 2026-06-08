// src/theme/motoTheme.js
import { createTheme } from '@mui/material/styles';

export const motoTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#E63946', // Racing Red
      dark: '#B71C1C',
      light: '#FF6B6B',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#1D3557', // Deep Navy
      light: '#457B9D',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#0A0A0B', // Obsidian
      paper: '#161618',   // Card surface
    },
    divider: 'rgba(255, 255, 255, 0.08)',
    text: {
      primary: '#FFFFFF',
      secondary: '#A0A0A5',
    },
  },
  typography: {
    fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
    h1: { fontSize: '3rem', fontWeight: 900, letterSpacing: '-1.5px' },
    h2: { fontSize: '2.25rem', fontWeight: 800, letterSpacing: '-1px' },
    h3: { fontSize: '1.75rem', fontWeight: 700 },
    h4: { fontSize: '1.5rem', fontWeight: 700 },
    h5: { fontSize: '1.25rem', fontWeight: 600 },
    h6: { fontSize: '1rem', fontWeight: 600 },
    button: {
      textTransform: 'none', // Ukidamo defaultni ALL CAPS za gumbe
      fontWeight: 700,
      letterSpacing: '0.5px',
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          padding: '10px 24px',
          borderRadius: '6px',
          transition: 'all 0.2s ease-in-out',
        },
        containedPrimary: {
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 4px 20px rgba(230, 57, 70, 0.4)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: '#161618',
          backgroundImage: 'none',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          boxShadow: '0 10px 30px rgba(0,0,0,0.4)',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            backgroundColor: '#0F0F12',
            '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.1)' },
            '&:hover fieldset': { borderColor: 'rgba(255, 255, 255, 0.2)' },
          },
        },
      },
    },
  },
});