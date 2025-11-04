import { Routes, Route, useNavigate } from 'react-router-dom';
import { Container, AppBar, Toolbar, Typography, Box, Button } from '@mui/material';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import TopKillersPage from './pages/TopKillers';

function App() {
  const navigate = useNavigate();

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            React Node SQLite App
          </Typography>
          <Button color="inherit" onClick={() => navigate('/top-killers')}>Top Killers</Button>
        </Toolbar>
      </AppBar>
      
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="*" element={<NotFoundPage />} />
          <Route path="/top-killers" element={<TopKillersPage />} />
        </Routes>
      </Container>
    </Box>
  );
}

export default App;
