import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import './App.css'
import Register from './pages/Register'

function App() {


  return (
    <>
      <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={ <Home />} />
        <Route path="/register" element={ <Register />} />
      </Routes>
      <Footer />
      </BrowserRouter>
    </>
  )
}

export default App
