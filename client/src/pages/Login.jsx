import React from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, TextField, Button } from '@mui/material'
import {  useDispatch } from 'react-redux';
import { authActions } from '../redux/store';

function Login() {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    //state
    const [inputs, setInputs] = React.useState({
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
        try {
            const { data } = await axios.post('/api/v1/user/login', { email: inputs.email, password: inputs.password });
            if (data.success) {
                localStorage.setItem('userId', data?.user._id);
                dispatch(authActions.login());
                alert('Login successful');
                navigate('/blogs');
            }
        } catch (error) {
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
                        Login
                    </Typography>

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
                        onClick={() => navigate('/register')}
                        type='submit'
                        sx={{ borderRadius: 3, marginTop: 3 }}
                        variant='contained'
                        color='secondary'
                    >
                        Create  an account? Log In
                    </Button>


                </Box>
            </form>

        </>
    )
}

export default Login