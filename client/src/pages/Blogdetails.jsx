import React, { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import { Box, Button, InputLabel, TextField, Typography } from "@mui/material";

const BlogDetails = () => {
  const [blog, setBlog] = useState({});
  const { id } = useParams();
  const navigate = useNavigate();
  const [inputs, setInputs] = useState({
    title: "",
    content: "",
    image: ""
  });

  // get blog details
  const getBlogDetail = async () => {
    try {
      const { data } = await axios.get(`/api/v1/blog/get-blog/${id}`);
      if (data?.success) {
        setBlog(data.blog);
        setInputs({
          title: data.blog.title,
          content: data.blog.content, // match backend field
          image: data.blog.image,
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getBlogDetail();
  }, [id]);

  // input change
  const handleChange = (e) => {
    setInputs((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  // form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.put(`/api/v1/blog/update-blog/${id}`, {
        title: inputs.title,
        content: inputs.content,
        image: inputs.image,
        user: localStorage.getItem("userId"), // correct user ID
      });
      if (data?.success) {
        toast.success("Blog Updated");
        navigate("/my-blogs");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <Box
          width="50%"
          border={3}
          borderRadius={2}
          p={3}
          m="auto"
          boxShadow="10px 10px 20px #ccc"
          display="flex"
          flexDirection="column"
          mt="30px"
        >
          <Typography
            variant="h4"
            textAlign="center"
            fontWeight="bold"
            pb={2}
            color="gray"
          >
            Update a Post
          </Typography>

          <InputLabel sx={{ mb: 1, mt: 2, fontSize: "18px", fontWeight: "bold" }}>
            Title
          </InputLabel>
          <TextField
            name="title"
            value={inputs.title}
            onChange={handleChange}
            margin="normal"
            variant="outlined"
            fullWidth
            required
          />

          <InputLabel sx={{ mb: 1, mt: 2, fontSize: "18px", fontWeight: "bold" }}>
            Content
          </InputLabel>
          <TextField
            name="content"
            value={inputs.content}
            onChange={handleChange}
            margin="normal"
            variant="outlined"
            fullWidth
            multiline
            rows={4}
            required
          />

          <InputLabel sx={{ mb: 1, mt: 2, fontSize: "18px", fontWeight: "bold" }}>
            Image URL
          </InputLabel>
          <TextField
            name="image"
            value={inputs.image}
            onChange={handleChange}
            margin="normal"
            variant="outlined"
            fullWidth
            required
          />

          <Button
            type="submit"
            color="warning"
            variant="contained"
            sx={{ mt: 3, fontWeight: "bold" }}
          >
            UPDATE
          </Button>
        </Box>
      </form>
    </div>
  );
};

export default BlogDetails;