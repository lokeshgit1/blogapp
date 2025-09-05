import React, { useState, useEffect } from 'react';
import axios from 'axios';
import BlogCard from '../components/BlogCard';

export default function Myblogs() {
  const [blogs, setBlogs] = useState([]);

  // get all blogs
  const getAllBlogs = async () => {
    try {
      const id = localStorage.getItem('userId');
      console.log("User ID from localStorage:", id);

      const { data } = await axios.get(`/api/v1/blog/user-blog/${id}`);
      if (data?.success) {
        setBlogs(data?.blogs); // make sure backend sends "blogs"
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAllBlogs();
  }, []);

  console.log(blogs);

  return (
    <div>
      {blogs && blogs.length > 0 ? (
        blogs.map(blog => (
          <BlogCard
            key={blog._id}
            id={blog._id}
            isUser={true}
            title={blog.title}
            content={blog.content}
            image={blog.image}
            username={blog.user?.username || "Unknown"}
            time={blog.createdAt}
          />
        ))
      ) : (
        <h1>No Blogs Found</h1>
      )}
    </div>
  );
}