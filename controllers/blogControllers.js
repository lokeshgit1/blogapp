const { default: mongoose } = require('mongoose');
const blogModel = require('../model/blogModel');
const userModel = require('../model/userModel');

//get all blogs
exports.getAllBlogController = async (req, res) => {
    try {
        const blogs = await blogModel.find({}).populate("user").sort({ createdAt: -1 }) //latest blogs first
        if (!blogs) {
            return res.status(200).send({
                success: false,
                message: 'no blog Found'
            })
        }
        return res.status(200).send({
            success: true,
            BlogCount: blogs.length,
            message: "Blogs fetched successfully",
            data: blogs
        })
    } catch (error) {
        console.log(error)
        return res.status(500).send({
            success: false,
            message: "error while getting Blogs",
            error
        })
    }
}

//create blog 
exports.createBlogController = async (req, res) => {
    try {
        const { title, content, image, user } = req.body;

        if (!title || !content || !image || !user) {
            return res.status(400).send({
                success: false,
                message: "All fields are required"
            });
        }

        const existingUser = await userModel.findById(user);
        if (!existingUser) {
            return res.status(404).send({
                success: false,
                message: "User not found"
            });
        }

        const session = await mongoose.startSession();
        session.startTransaction();

        const newBlog = new blogModel({
            title,
            content,
            image,
            user: existingUser._id
        });

        await newBlog.save({ session });
        existingUser.blogs.push(newBlog);
        await existingUser.save({ session });

        await session.commitTransaction();
        //session.endSession();
        await newBlog.save();

        return res.status(201).send({
            success: true,
            message: "Blog created successfully",
            newBlog
        });

    } catch (error) {
        console.log(error);
        return res.status(500).send({
            success: false,
            message: "Error while creating Blog",
            error
        });
    }
};

//update blog 
exports.updateBlogController = async (req, res) => {
    try {
        const { id } = req.params
        const { title, content, image } = req.body
        const blog = await blogModel.findByIdAndUpdate(
            id,
            { ...req.body },
            { new: true }
        );
        return res.status(200).send({
            success: true,
            message: "Blog updated successfully",
            blog
        })

    } catch (error) {
        console.log(error)
        return res.status(400).send({
            success: false,
            message: "error while updating the blog ",
            error
        })
    }
}

//single blog 
exports.getSingleBlogController = async (req, res) => {
    try {
        const { id } = req.params
        const blog = await blogModel.findById(id)
        if (!blog) {
            return res.status(404).send({
                success: false,
                message: "Blog not found"
            })
        }
        return res.status(200).send({
            success: true,
            message: "Blog fetched successfully",
            blog
        })
    } catch (error) {
        console.log(error)
        return res.status(400).send({
            success: false,
            message: "error while getting single blog ",
            error
        })
    }
}

//delete blog 
exports.deleteBlogController = async (req, res) => {
    try {
        const { id } = req.params;

        // 1. Find the blog and populate the user
        const blog = await blogModel.findById(id).populate("user");

        // 2. If no blog found, return early
        if (!blog) {
            return res.status(404).send({
                success: false,
                message: "Blog not found"
            });
        }

        // 3. Remove blog reference from user's blogs array
        blog.user.blogs.pull(blog);
        await blog.user.save();

        // 4. Delete the blog itself
        await blogModel.findByIdAndDelete(id);

        return res.status(200).send({
            success: true,
            message: "Blog deleted successfully",
            blog
        });

    } catch (error) {
        console.error(error);
        return res.status(500).send({
            success: false,
            message: "Error while deleting the blog",
            error
        });
    }
};

//user blog
exports.userBlogController = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await userModel.findById(id).populate("blogs");
        if (!user) {
            return res.status(404).send({
                success: false,
                message: "User not found"
            });
        }
        return res.status(200).send({
            success: true,
            message: "User blogs fetched successfully",
            blogs: user.blogs
        });
    } catch (error) {
        console.error(error);
        return res.status(500).send({
            success: false,
            message: "Error while fetching user blogs",
            error
        });
    }
};