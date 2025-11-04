import React from 'react';
import { Typography, Paper, Box, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
const HomePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Box>
      <Paper elevation={3} sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Welcome to React Node SQLite App
        </Typography>
        
        <Typography variant="h6" color="text.secondary" paragraph>
          A full-stack application built with:
        </Typography>
        
        <Box sx={{ mt: 3, mb: 3 }}>
          <Typography variant="body1" component="div">
            • React 18 with TypeScript
          </Typography>
          <Typography variant="body1" component="div">
            • Node.js with Express and TypeScript
          </Typography>
          <Typography variant="body1" component="div">
            • SQLite Database
          </Typography>
          <Typography variant="body1" component="div">
            • Material-UI for styling
          </Typography>
        </Box>
        
        <Button 
          variant="contained" 
          size="large"
          onClick={() => navigate('/api-test')}
        >
          Test API Connection
        </Button>
      </Paper>
    </Box>
  );
};

export default HomePage;
