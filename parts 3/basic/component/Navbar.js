import React from 'react'
import Link from 'next/link'

const Navbar = () => {
  return (
    <header className="bg-slate-800 text-white flex justify-between p-4 items-center min-h-[90vh]:">
        <h2> Facebook</h2>
     <nav className='space-x-4'>
     <Link href="/home">Home</Link> 
     <Link href="/about">About</Link> 
     <Link href="/contact">Contact us</Link> 
     <Link href="/blog">Blogs</Link> 

        </nav>
    </header>
  )
}

export default Navbar
