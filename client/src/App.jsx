import React from 'react'
import Header from './components/Header'
import {Route,Routes} from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Blogs from './pages/Blogs'
import Myblogs from './pages/Myblogs'
import Home from './pages/Home'
import Create from './pages/Create'
import Blogdetails from './pages/Blogdetails'
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <div>
      <Header />
      <Toaster />
      <Routes>
         <Route path="/" element={<Home/>} />
         <Route path="/blogs" element={<Blogs />} />
         <Route path="/my-blogs" element={<Myblogs />} />
         <Route path="/blog-details/:id" element={<Blogdetails />} />
          <Route path="/create-blog" element={<Create />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  )
}

export default App