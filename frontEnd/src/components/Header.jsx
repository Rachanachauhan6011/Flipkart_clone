import React from 'react'
import { Search } from "lucide-react"
import { CircleUserRound } from 'lucide-react'
import { ShoppingCart } from 'lucide-react'

const Header = () => {
  return (
    <div className='h-auto items-center justify-between flex  bg-white '>
      <div className='items-center ml-25 '>
        <img src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/fkheaderlogo_exploreplus-44005d.svg" alt="" className='flex cursor-pointer ' />
      </div>
      <div className='flex w-1/2 items-center justify-center p-4 '>
      <button className='rounded-l-sm bg-gray-200 text-gray-400 h-12 pl-2 items-center w-10'><Search /></button>
        <input type="text" placeholder='Search for Products, Brands and More' className='flex bg-gray-100 h-12 p-2 pl-4 w-full rounded-r-md' />

      </div>
      <div className='flex items-center justify-center font-semibold gap-4 '>
        <button className='flex items-center justify-between gap-3 hover:bg-blue-700 px-3 py-3 rounded-md hover:text-white cursor-pointer'><CircleUserRound />Login</button>
        <button className='flex items-center justify-center px-3 py-3 gap-3 cursor-pointer '> <ShoppingCart />Cart </button>
        <button className='items-center justify-center px-3 py-3 gap-3  flex cursor-pointer'><img src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/Store-9eeae2.svg" alt="" />Become a Seller</button>
      </div>

    </div>
  )
}

export default Header