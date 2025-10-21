import React from 'react'

const Navbar = () => {
  return (
   <header className='bg-indigo-400'>
    <nav className='mx-auto lg:w-[80%] flex justify-between items-center py-2'>
       <a href="" className='text-2xl font-extrabold text-white text-shadow-2xs flex items-center justify-center'><img src="https://cdn.iconscout.com/icon/premium/png-256-thumb/expense-tracker-app-icon-svg-download-png-3536529.png" className='h-12 w-15' />  Expenci</a>
        <ul className='flex gap-x-3 justify-center items-center text-white' >
            <li><a href="">Home</a> </li>
            <li><a href="">About</a> </li>
            <li><a href="">Contact</a> </li>
        </ul>
    </nav>
   </header>
  )
}

export default Navbar