import React from 'react';
import { Box, AppBar, Toolbar, Button, Typography,Tabs,Tab } from '@mui/material';
import { Link, Navigate } from 'react-router-dom';
import {useSelector,useDispatch} from 'react-redux';
import { useState } from 'react';
import { authActions } from '../redux/store';
import { useNavigate } from 'react-router-dom';

function Header() {
    //global state
    const isLogin = useSelector((state) => state.auth.isLogin);
    const dispatch = useDispatch();
    const navigate = useNavigate();
   

    //state
    const [value, setValue] = useState(0);

    //logout
    const handleLogOut = (e)=>{
        try{
            dispatch(authActions.logout())
            alert('logout successfully')
            navigate('/login')
        }catch(error)
        {
            console.log(error)
        }

    }
    
    return (
        <AppBar position="sticky">
            <Toolbar>
                <Typography variant="h6">
                    Blog App
                </Typography>
                {isLogin && (
                    <Box display={'flex'} marginLeft="auto" marginRight={'auto'}>
                    <Tabs textColor="inherit" value={value} onChange={(e,val)=>setValue(val)}>
                        <Tab LinkComponent={Link} to="/blogs" label="Blogs" />
                        <Tab LinkComponent={Link} to="/my-blogs" label="My Blogs" />
                        <Tab LinkComponent={Link} to="/create-blog" label="Create Blog" />
                    </Tabs>
                </Box>
                )}
                <Box display="flex" marginLeft="auto">
                  {!isLogin && ( <> 
                   <Button sx={{ margin: 1, color: "white" }} LinkComponent={Link} to="/login">
                   Login
                   </Button>

                    <Button sx={{ margin: 1, color: "white" }} LinkComponent={Link} to="/register">
                    SignUp
                    </Button>
                </>
                )}
                {isLogin && (
                    <Button onClick={handleLogOut} sx={{ margin: 1, color: "white" }}  to="/login">
                        LogOut</Button>
                )}
                </Box>
            </Toolbar>
        </AppBar>
    );
}

export default Header;