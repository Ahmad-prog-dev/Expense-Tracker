import React from 'react'
import { FaCopyright } from 'react-icons/fa'
import {Link} from 'react-scroll'
import { FaArrowUp } from 'react-icons/fa'
const Footer = () => {
  return (
    <>
    <div className='bg-black text-white flex justify-center items-center gap-2' style={{padding:'20px'}}>
      <FaCopyright className='fill-yellow-500 lg:size-5 size-8'/>
      <p className='text-lg text-center'>Copyright 2025, Prime Construction, All Rights Reserved</p>
    </div>
    <div id='icon-box' className='bg-yellow-500 text-black rounded-full hover:bg-black hover:text-white cursor-pointer fixed lg:bottom-6' style={{padding:'12px', right:'24px', bottom:'36px'}}>
      <Link to='home' spy={true} offset={-100} smooth={true}><FaArrowUp className='size-6'/></Link>
    </div>
    </>
  )
}

export default Footer