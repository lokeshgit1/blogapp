import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Box, Typography, TextField, Button } from '@mui/material'
import axios from 'axios'

function Register() {
    const navigate = useNavigate();

    //state
    const [inputs, setInputs] = React.useState({
        username: '',
        email: '',
        password: ''
    });
    const handleChange = (e) => {
        setInputs((prevState) => ({
            ...prevState,
            [e.target.name]: e.target.value
        }));
    }
    const handleSubmit = async (e) => {
        e.preventDefault()
        try{
            const {data} = await axios.post('/api/v1/user/register', {username:inputs.username,email:inputs.email,password:inputs.password});
            if(data.success)
            {
                alert('Registration successful');
                navigate('/login');
            }
        }catch(error)
        {
            console.log(error);
        }
    }

    return (
        <>
        <form onSubmit={handleSubmit}>
            <Box maxWidth={400} display="flex" flexDirection={'column'} alignItems="center" justifyContent={'center'} boxShadow="10px 10px 20px #ccc" padding={3} margin='auto' marginTop={5} borderRadius={5}>
                <Typography variant='h4'
                    sx={{ textTransform: 'uppercase' }}
                    padding={3}
                    textAlign={'center'}>
                    Sign-Up
                </Typography>
                <TextField
                    placeholder='username'
                    value={inputs.username}
                    onChange={handleChange}
                    name='username'
                    margin='normal'
                    type='text'
                    required
                />
                <TextField
                    placeholder='email'
                    value={inputs.email}
                    onChange={handleChange}
                    name='email'
                    margin='normal'
                    type='email'
                    required
                />
                <TextField
                    placeholder='password'
                    value={inputs.password}
                    onChange={handleChange}
                    name='password'
                    margin='normal'
                    type='password'
                    required
                />
                <Button
                    type='submit'
                    sx={{ borderRadius: 3, marginTop: 3 }}
                    variant='contained'
                    color='primary'
                >
                    Submit
                </Button>
               
                    <Button
                        onClick={() => navigate('/login')}
                        type='submit'
                        sx={{ borderRadius: 3 ,marginTop: 3 }}
                        variant='contained'
                        color='secondary'
                    >
                       Already have an account? Log In
                    </Button>
                  
            </Box>
            </form>

        </>
    )
}

export default Register