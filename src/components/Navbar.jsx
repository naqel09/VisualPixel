import React from 'react'
import { assets } from '../assets/assets'

const Navbar = () => {
    return (
        <nav className="z-50 flex items-center justify-between bg-blue-600 w-full py-4 px-6 md:px-16 lg:px-24 xl:px-32 backdrop-blur text-white text-sm shadow-md">
            <a href="https://prebuiltui.com" className='flex items-center gap-3'>
                <img src={assets.logo} alt="" className='w-15' />
                <h1 className='text-3xl font-semibold uppercase'>Visual pixel</h1>
            </a>

            <div className="hidden md:flex items-center gap-8 transition duration-500">
                <a href="/" className="hover:text-slate-300 text-black transition">
                    Home
                </a>
                <a href="/products" className="hover:text-slate-300 text-black transition">
                    Products
                </a>
                <a href="/stories" className="hover:text-slate-300 text-black transition">
                    Stories
                </a>
                <a href="/pricing" className="hover:text-slate-300 text-black transition">
                    Pricing
                </a>
                <button className="hidden md:block px-6 py-2.5 text-black bg-white hover:bg-gray-200 cursor-pointer active:scale-95 transition-all rounded-full">
                    Shop Now
                </button>
            </div>


            <button id="open-menu" className="md:hidden active:scale-90 transition">
                <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-menu-icon lucide-menu"><path d="M4 5h16" /><path d="M4 12h16" /><path d="M4 19h16" /></svg>
            </button>
        </nav>
    )
}

export default Navbar
