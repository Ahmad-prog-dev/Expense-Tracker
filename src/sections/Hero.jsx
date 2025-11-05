import React from 'react'
import heroimg from '../images/heroimg.png'
import {motion} from 'framer-motion'
import backImage from '../images/homeimg.webp'
import {slideUpVariants, zoomInVariants} from './animation'
const Hero = () => {
  return (
    <div id='home' className='bg-black w-full lg:h-[700px] h-fit lg:pt-[0px] lg:px-[150px] flex justify-between items-center lg:flex-row flex-col lg:gap-5 gap-12.5 bg-cover bg-center' style={{backgroundImage:`url(${backImage})`,margin:'auto',  padding:'60px 20px 0px 20px'}}>
      <motion.div initial='hidden' whileInView='visible' varient={slideUpVariants} className='lg:w-[60%] w-full flex flex-col justify-center items-start lg:gap-8 gap-4'>
        <motion.h1 variants={slideUpVariants} className='text-yellow-500 text-2xl '>WE ARE BUILDERS</motion.h1>
        <motion.h1 variants={slideUpVariants} className='text-white uppercase text-[50px] font-bold'>we will build your dream</motion.h1>
        <div className='w-30 h-1.5 bg-yellow-500'></div>
        <p className='text-white text-[20px]'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Soluta numquam alias voluptatibus placeat molestias porro eius sint aliquam a dolorum.</p>
        <motion.div initial='hidden' whileInView='visible' variants={zoomInVariants} className='flex justify-center items-center gap-5'>
          <motion.button variants={zoomInVariants} className='bg-yellow-500 hover:bg-white hover:text-black  rounded-lg text-black font-bold' style={{padding:'12px 40px'}}>Read More</motion.button>
          <motion.button variants={zoomInVariants} className='border-white hover:border-yellow-500 border-2 rounded-lg text-white font-bold' style={{padding:'12px 40px'}}>Reach Us</motion.button>
        </motion.div>
      </motion.div>
      <div className='w-[40%] flex flex-col justify-end items-end'>
        <motion.img 
        initial='hidden' whileInView='visible' variants={zoomInVariants} src={heroimg} className='lg:h-150 h-75 lg:mb-[-100px]'
        /> 
         
       
      </div>
    </div>
  )
}

export default Hero