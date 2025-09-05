const express = require('express');
const { 
    getAllBlogController,
    createBlogController, 
    updateBlogController, 
    getSingleBlogController, 
    deleteBlogController,
    userBlogController
} = require('../controllers/blogControllers')


//routes object 
const blogRoutes = express.Router();

//routes
//get || all  blog
blogRoutes.get('/all-blog', getAllBlogController)

//post || create blog 
blogRoutes.post('/create-blog', createBlogController)

//put || update the blog 
blogRoutes.put('/update-blog/:id', updateBlogController)

//get || single blog
blogRoutes.get('/single-blog/:id', getSingleBlogController)

//delete || delete blog
blogRoutes.delete('/delete-blog/:id', deleteBlogController)

//get || user blogs
blogRoutes.get('/user-blog/:id', userBlogController)

module.exports = blogRoutes;