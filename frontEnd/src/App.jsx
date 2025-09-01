import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'
import Header from "./components/Header"
import Navbar from './components/Navbar'
import ProductCard1 from './components/ProductCard1'
import ProductCard2 from './components/ProductCard2'
import ProductCard3 from './components/ProductCard3'
import ProductCard4 from './components/ProductCard4'
import ProductCard5 from './components/ProductCard5'
import ProductCard6 from './components/ProductCard6'
import ProductCard7  from './components/ProductCard7'
import ProductCard8 from './components/ProductCard8'
import ProductCard9 from './components/ProductCard9'
import ProductCard10 from './components/ProductCard10'
import ProductCard11 from './components/ProductCard11'
import Footer from './components/Footer'
import Footer2 from './components/Footer2'
function App() {

  return (
    <BrowserRouter>
      <div className='h-auto bg-gray-100'>
        <Header />
        <div className='h-auto bg-white mt-2 w-auto mx-5  '>
          <Navbar />
        </div>
        <div className='h-auto mt-4 w-auto mx-5 '>
          <img src="https://rukminim1.flixcart.com/fk-p-flap/3240/540/image/076c4f2ee87225d7.jpg?q=60" alt="" />
        </div>
        <div className='h-auto mt-4 w-auto mx-5'>
          <ProductCard1 />
        </div>
        <div className='h-auto mt-4 w-auto mx-5'>
          <ProductCard2 />
        </div>
        <div className='h-auto mt-4 w-auto mx-5'>
          <ProductCard3 />
        </div>
        <div className='h-auto mt-4 w-auto mx-5'>
          <ProductCard4 />
        </div>
        <div className='h-auto mt-4 w-auto mx-5'>
          <ProductCard5 />
        </div>
        <div className='h-auto mt-4 w-auto mx-5'>
          <ProductCard6 />
        </div>
        <div className='h-auto mt-4 w-auto mx-5'>
          <ProductCard7 />
        </div>
        <div className='h-auto mt-4 w-auto mx-5'>
          <ProductCard8 />
        </div>
        <div className='h-auto mt-4 w-auto mx-5'>
          <ProductCard9 />
        </div>
        <div className='h-auto mt-4 w-auto mx-5'>
          <ProductCard10 />
        </div>
        <div className='h-auto mt-4 w-auto mx-5'>
          <ProductCard11 />
        </div>
       <Footer2/>
        <Footer/>
      </div>
    </BrowserRouter>

  )
}

export default App
