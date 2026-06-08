// src/pages/Home.jsx
import { Box, Typography, Button, Container, Grid, Paper } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();

  return (
    <Box sx={{ minHeight: '90vh', display: 'flex', alignItems: 'center', pt: 8 }}>
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          
          {/* Hero Text */}
          <Grid item xs={12} textAlign="center" className="animate-fade">
            <Typography 
              variant="h1" 
              sx={{ 
                fontSize: { xs: '3.5rem', md: '6rem' }, 
                mb: 2,
                lineHeight: 1,
                textTransform: 'uppercase'
              }}
            >
              Oblikuj svoju <br />
              <span style={{ color: '#E63946' }}>Brzinu</span>
            </Typography>
            
            <Typography 
              variant="h5" 
              sx={{ color: 'text.secondary', mb: 5, maxWidth: '700px', mx: 'auto', fontWeight: 400 }}
            >
              MotoForge je elitna platforma za organizaciju amaterskih motorsport natjecanja. 
              Pridruži se tisućama vozača na stazi.
            </Typography>

            <Box sx={{ display: 'flex', gap: 3, justifyContent: 'center' }}>
              <Button 
                variant="contained" 
                size="large" 
                onClick={() => navigate('/events')}
                sx={{ px: 6, py: 2, fontSize: '1.1rem' }}
              >
                Pregledaj Trke
              </Button>
              <Button 
                variant="outlined" 
                size="large" 
                onClick={() => navigate('/register')}
                sx={{ px: 6, py: 2, fontSize: '1.1rem', color: 'white', borderColor: 'rgba(255,255,255,0.2)' }}
              >
                Kreiraj Račun
              </Button>
            </Box>
          </Grid>

          {/* Stats Section */}
          <Grid item xs={12} sx={{ mt: 10 }}>
            <Grid container spacing={3}>
              {[
                { label: 'Aktivnih događaja', val: '50+' },
                { label: 'Registriranih vozača', val: '1,200+' },
                { label: 'Završenih utrka', val: '3,500+' }
              ].map((stat, i) => (
                <Grid item xs={12} md={4} key={i}>
                  <Paper className="glass-effect" sx={{ p: 4, textAlign: 'center' }}>
                    <Typography variant="h3" color="primary" sx={{ mb: 1 }}>{stat.val}</Typography>
                    <Typography variant="body1" sx={{ color: 'text.secondary', textTransform: 'uppercase', letterSpacing: 1 }}>
                      {stat.label}
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
}