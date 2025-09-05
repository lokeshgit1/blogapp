import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Button, Typography, Box, Paper } from '@mui/material';

export default function Home() {
  const isLogin = useSelector((state) => state.auth.isLogin);
  const navigate = useNavigate();

  // Redirect logged-in users to blogs
  if (isLogin) {
    navigate("/blogs");
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #e3f2fd, #bbdefb)',
        padding: 2
      }}
    >
      <Paper
        elevation={6}
        sx={{
          padding: 5,
          borderRadius: 4,
          textAlign: 'center',
          maxWidth: 600,
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          backdropFilter: 'blur(6px)',
        }}
      >
        <Typography
          variant="h3"
          gutterBottom
          sx={{
            fontWeight: 700,
            color: 'primary.main',
            mb: 2
          }}
        >
          Welcome to Blog App
        </Typography>

        <Typography
          variant="h6"
          sx={{
            maxWidth: 500,
            margin: '0 auto',
            color: 'text.secondary',
            mb: 4
          }}
        >
          Share your thoughts, read amazing posts, and connect with others.
          Please log in or sign up to get started.
        </Typography>

        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
          <Button
            variant="contained"
            color="primary"
            size="large"
            sx={{
              px: 4,
              borderRadius: 3,
              fontWeight: 600,
              '&:hover': {
                backgroundColor: '#1976d2'
              }
            }}
            onClick={() => navigate('/login')}
          >
            Login
          </Button>

          <Button
            variant="outlined"
            color="secondary"
            size="large"
            sx={{
              px: 4,
              borderRadius: 3,
              fontWeight: 600,
              borderWidth: 2,
              '&:hover': {
                borderWidth: 2,
                backgroundColor: 'rgba(2, 136, 209, 0.08)'
              }
            }}
            onClick={() => navigate('/register')}
          >
            Sign Up
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}