const blogs = require('../models/blogModel');

// Create Blog Post
exports.createBlog = (req, res) => {
    const { title, content, author } = req.body;

    if (!title || !content || !author) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const newBlog = {
        id: blogs.length + 1,
        title,
        content,
        author
    };

    blogs.push(newBlog);
    res.status(201).json({ message: "Blog created successfully", blog: newBlog });
};

// Read All Blog Posts
exports.getAllBlogs = (req, res) => {
    res.status(200).json({ message: "All blogs fetched successfully", blogs });
};

// Read Single Blog by ID
exports.getBlogById = (req, res) => {
    const blogId = parseInt(req.params.id);
    const blog = blogs.find(b => b.id === blogId);

    if (!blog) {
        return res.status(404).json({ message: "Blog not found" });
    }

    res.status(200).json({ message: "Blog fetched successfully", blog });
};

// Update Blog
exports.updateBlog = (req, res) => {
    const blogId = parseInt(req.params.id);
    const { title, content } = req.body;
    const blogIndex = blogs.findIndex(b => b.id === blogId);

    if (blogIndex === -1) {
        return res.status(404).json({ message: "Blog not found" });
    }

    if (title) blogs[blogIndex].title = title;
    if (content) blogs[blogIndex].content = content;

    res.status(200).json({ message: "Blog updated successfully", blog: blogs[blogIndex] });
};

// Delete Blog
exports.deleteBlog = (req, res) => {
    const blogId = parseInt(req.params.id);
    const blogIndex = blogs.findIndex(b => b.id === blogId);

    if (blogIndex === -1) {
        return res.status(404).json({ message: "Blog not found" });
    }

    blogs.splice(blogIndex, 1);
    res.status(200).json({ message: "Blog deleted successfully" });
};
