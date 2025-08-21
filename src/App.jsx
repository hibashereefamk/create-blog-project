import { useState } from 'react'
import { Routes,Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import './App.css'
import CreateBlog from './components/CreateBlog.jsx'
import Home from './components/Home.jsx'
import Blog from './components/Blog.jsx'


function App() {
return (
<>
<Navbar/>

<Routes>
  <Route path='/' element={<Home/>}/>
  <Route path='/blog/:id' element={<Blog/> }/>
  <Route path='/createblog' element={<CreateBlog/>}/>
  
</Routes>


</>
)
}

export default App
