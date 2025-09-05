const mongoose = require('mongoose')

const blogSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Title is required"]
    },
    content: {
        type: String,
        required: [true, "Content is required"]
    },
    image:
    {
        type: String,
        required: [true, "Image is required"]
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: [true, "User is required"]
    }
    // createdAt: {
    //     type: Date,
    //     default: Date.now
    // }
}, { timestamps: true });

const blogModel = mongoose.model('Blog', blogSchema);

module.exports = blogModel;