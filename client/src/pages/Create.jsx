import React, { useState } from 'react';
import axios from 'axios';
import { Typography, Box, InputLabel, TextField, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function Create() {
    const Navigate = useNavigate();
  const [inputs, setInputs] = useState({
    title: '',
    content: '',
    image: ''
  });

  // Handle input change
  const handleChange = (e) => {
    setInputs((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value
    }));
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    try{
    e.preventDefault();
    console.log(inputs);
    const { data } = await axios.post('api/v1/blog/create-blog',{...inputs,user:localStorage.getItem('userId')});
    if(data?.success){
    alert('Blog Created Successfully');
    Navigate('/my-blogs');
    }
  }catch(error){
      console.error(error);
      alert('Error creating blog');
    }
    // You can send data to backend here
    // await axios.post('/api/v1/blog/create-blog', { ...inputs, user: localStorage.getItem('userId') });
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        border: 3,
        borderRadius: 2,
        p: 3,
        m: 'auto',
        mt: 5,
        display: 'flex',
        flexDirection: 'column',
        width: '80%',
        maxWidth: 600,
        boxShadow: '10px 10px 20px #ccc',
        backgroundColor: '#fff'
      }}
    >
      <Typography
        variant="h4"
        textAlign="center"
        fontWeight="bold"
        color="primary"
        mb={2}
      >
        Create a Blog
      </Typography>

      {/* Title */}
      <InputLabel sx={{ mb: 1, fontSize: '18px', fontWeight: 'bold' }}>
        Title
      </InputLabel>
      <TextField
        name="title"
        value={inputs.title}
        onChange={handleChange}
        variant="outlined"
        fullWidth
        required
      />

      {/* Content */}
      <InputLabel sx={{ mb: 1, mt: 2, fontSize: '18px', fontWeight: 'bold' }}>
        Content
      </InputLabel>
      <TextField
        name="content"
        value={inputs.content}
        onChange={handleChange}
        variant="outlined"
        multiline
        rows={4}
        fullWidth
      />

      {/* Image URL */}
      <InputLabel sx={{ mb: 1, mt: 2, fontSize: '18px', fontWeight: 'bold' }}>
        Image URL
      </InputLabel>
      <TextField
        name="image"
        value={inputs.image}
        onChange={handleChange}
        variant="outlined"
        fullWidth
      />

      <Button
        type="submit"
        variant="contained"
        color="primary"
        sx={{ mt: 3, fontWeight: 'bold', borderRadius: 2 }}
      >
        Create
      </Button>
    </Box>
  );
}