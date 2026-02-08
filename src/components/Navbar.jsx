import React from 'react'

const Navbar = () => {
  return (
    <div>
      <nav className="bg-slate-900 text-white px-8 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">Sahil Tech Service</h1>
      <div className="space-x-6">
        <a href='#' className="hover:text-green-400 cursor-pointer">Home</a>
        <a href='#services' className="hover:text-green-400 cursor-pointer">Services</a>
        <a href='#contact' className="hover:text-green-400 cursor-pointer">Contact</a>
      </div>
    </nav>
    </div>
  )
}

export default Navbar
