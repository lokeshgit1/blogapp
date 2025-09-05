import axios from 'axios'
import React,{useState,useEffect} from 'react'
import BlogCard from '../components/BlogCard'

function Blogs() {
  const [blogs,setBlogs] = useState([])
  //get all blogs
  const getAllBlogs = async()=>{
    try{
      const {data} = await axios.get("/api/v1/blog/all-blog")
      if(data?.success)
      {
        setBlogs(data?.data)
      }

    }catch(error){
      console.log(error)
    }
  }
  useEffect(()=>{
    getAllBlogs()
  },[])
  return (
    <div>
      {blogs && blogs.map(blog=>(
        <BlogCard 
          key={blog._id}
           id={blog._id}
          isUser={localStorage.getItem('userId')===blog.user?._id}
          title={blog.title}
          content={blog.content}
          image={blog.image}
          username={blog.user?.username || "Unknown"}
          time={blog.createdAt}
        />
      ))}
    </div>
  )
}

export default Blogs