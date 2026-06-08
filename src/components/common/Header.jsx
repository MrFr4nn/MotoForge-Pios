// src/components/common/Header.jsx
import { AppBar, Toolbar, Typography, Button, Box, Container } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

export function Header() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <AppBar position="sticky" elevation={0} className="glass-effect" sx={{ background: 'rgba(10, 10, 11, 0.8)' }}>
      <Container maxWidth="xl">
        <Toolbar sx={{ justifyContent: 'space-between', py: 1 }}>
          
          <Typography 
            variant="h5" 
            component={Link} 
            to="/" 
            sx={{ fontWeight: 900, letterSpacing: '-1.5px', color: 'primary.main', display: 'flex', alignItems: 'center' }}
          >
            MOTO<span style={{ color: 'white' }}>FORGE</span>
          </Typography>

          <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>
            <Button component={Link} to="/events" sx={{ color: 'text.secondary', '&:hover': { color: 'white' } }}>
              Događaji
            </Button>

            {isAuthenticated ? (
              <>
                <Button 
                  onClick={() => navigate(user.role === 'ADMIN' ? '/admin/dashboard' : '/participant/dashboard')}
                  variant="outlined" 
                  color="primary"
                >
                  Panel
                </Button>
                <Button onClick={logout} sx={{ color: 'primary.main' }}>Odjava</Button>
              </>
            ) : (
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button component={Link} to="/login" sx={{ color: 'white' }}>Prijava</Button>
                <Button component={Link} to="/register" variant="contained" color="primary">
                  Registracija
                </Button>
              </Box>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Header;