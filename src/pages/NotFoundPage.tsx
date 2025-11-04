import React from 'react';
import { Typography, Paper, Box, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Box>
      <Paper elevation={3} sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h2" component="h1" gutterBottom>
          404
        </Typography>
        
        <Typography variant="h5" color="text.secondary" paragraph>
          Page Not Found
        </Typography>
        
        <Typography variant="body1" paragraph>
          The page you're looking for doesn't exist.
        </Typography>
        
        <Button 
          variant="contained" 
          size="large"
          onClick={() => navigate('/')}
        >
          Go Home
        </Button>
      </Paper>
    </Box>
  );
};

export default NotFoundPage;
