import React, { useState } from 'react'
import {FaXmark, FaBars} from 'react-icons/fa6'
import {Link} from 'react-scroll'

const Header = () => {
  let [isOpen, setIsOpen] = useState(false);
  let toggle = ()=>{
    setIsOpen(!isOpen);
  }
  let close = ()=>{
    setIsOpen(false);
  }
  let navItem = [
    {link:'Home', path:'home'},
    {link:'About', path:'about'},
    {link:'Services', path:'services'},
    {link:'Projects', path:'projects'},
    {link:'Contact', path:'contact'}
  ]
  return (
    <nav className='w-full flex bg-white justify-between items-center gap-1 sticky z-50'style={{padding:'12px 24px', top:'0px'}} >
      <h1 className='text-black md:text-4xl text-3xl font-bold font-gilroy'>Prime<span className='text-yellow-500 italic'>Structures</span></h1>
      <ul className='lg:flex justify-center items-center gap-6 hidden'>
        {navItem.map(({link, path})=>(
          <Link key={path} className='text-black font-bold uppercase cursor-pointer rounded-full hover:bg-yellow-500 hover:text-black text-[15px]' style={{padding:'12px'}} to={path} spy={true} offset={-100} smooth={true}>{link}</Link>
        ))}
      </ul>
      <button className='bg-yellow-500 hover:bg-black hover:text-white text-black rounded-full font-semibold transform hover:scale-105 transition-transform duration-300 cursor-pointer md:flex hidden' style={{padding:'12px 40px'}}>REACH US</button>
      <div className='flex justify-between items-center lg:hidden' style={{marginTop:'12px'}} onClick={toggle}>
        <div>{isOpen ? <FaXmark className='text-yellow-500 text-3xl cursor-pointer'/>:<FaBars className='text-yellow-500 text-3xl cursor-pointer'/>}</div>
      </div>
      <div className={`${isOpen? 'flex':'hidden'} w-full h-fit bg-yellow-500 absolute lg:hidden`} style={{padding:'16px', top:'72px', left:'0px'}} onClick={close}>
        <ul className='flex flex-col justify-center items-center gap-2 w-full'>
          {navItem.map(({link, path})=>(
            <Link key={path} className='text-black uppercase font-semibold cursor-pointer rounded-lg hover:bg-black hover:text-white w-full' style={{padding:'8px'}} to={path} spy={true} offset={-100} smooth={true}>{link}</Link>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export default Header