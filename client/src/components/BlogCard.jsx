import * as React from 'react';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import { red } from '@mui/material/colors';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { IconButton, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function BlogCard({ title, content, image, username, time, id, isUser }) {
    const navigate = useNavigate();
    const handledit = () => {
        navigate(`/blog-details/${id}`);
    }
    const handleDelete = async () => {
        e.preventDefault();
        try {
            const { data } = await axios.delete(`/api/v1/blog/delete-blog/${id}`);
            if (data?.success) {
                alert("Blog Deleted");
                window.location.reload();
            }
        } catch (error) {
            console.log(error);
        }
    };
    return (
        <Card
            sx={{
                width: '40%',
                margin: 'auto',
                mt: 2,
                p: 2,
                borderRadius: 3,
                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
                },
            }}
        >
            {isUser && (
                <Box display="flex" justifyContent="flex-end" gap={1} mb={2}>
                    <IconButton onClick={handledit} aria-label="edit" color="primary">
                        <EditIcon />
                    </IconButton>
                    <IconButton onClick={handleDelete} aria-label="delete" color="error">
                        <DeleteIcon />
                    </IconButton>
                </Box>
            )}

            <CardHeader
                avatar={
                    <Avatar sx={{ bgcolor: red[500] }} aria-label="recipe">
                        {username?.[0]?.toUpperCase() || "?"}
                    </Avatar>
                }
                title={username}
                subheader={new Date(time).toLocaleDateString()}
            />

            <CardMedia
                component="img"
                height="194"
                image={image}
                alt={title}
                sx={{ borderRadius: 2 }}
            />

            <CardContent>
                <Typography variant="h6" color="text.primary" gutterBottom>
                    {title}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {content}
                </Typography>
            </CardContent>
        </Card>
    );
}