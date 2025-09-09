import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import Home from './Home'
import About from './About'
import Contact from './Contact'
import TodoApp from './TodoApp'
import {Route,Routes} from 'react-router-dom'
import Navbar from './Navbar'

function App() {
  

  return (
    <>
      <h1>Hello React Application</h1>
     <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>

      <Route path='/about' element={<About/>}/>

      <Route path='/contact' element={<Contact/>}/>
     
      <Route path='/todo' element={<TodoApp/>}/>

    </Routes>
    </>
  )
}

export default App
