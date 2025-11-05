import React from 'react'
import {motion} from 'framer-motion'
import { slideUpVariants, zoomInVariants } from './animation'
const About = () => {
  return (
    <div className='lg:w-[80%] w-[90%] flex lg:flex-row flex-col justify-between items-start gap-12.5' id='about'  style={{margin:'auto', padding:'60px 0'}}>
      <motion.div initial='hidden' whileInView='visible' variants={slideUpVariants} className='lg:w-[60%] w-full flex flex-col justify-center items-start gap-6'>
        <motion.h1 variants={slideUpVariants} className='text-yellow-500 text-2xl '>WELCOME TO</motion.h1>
        <motion.h1 variants={slideUpVariants} className='text-white uppercase text-[40px] font-bold'>Construction Website</motion.h1>
        <div className='w-30 h-1.5 bg-yellow-500 '></div>
        <p className='text-3xl italic text-gray-50 'style={{marginTop:'60px'}}>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quis laborum omnis quisquam eos beatae doloribus repellendus totam delectus.</p>
      </motion.div>
      <motion.div initial='hidden' whileInView='visible' variants={slideUpVariants} className='lg:w-[40%] w-full flex-col justify-center items-start gap-6'>
        <p className='text-white text-lg text-justify'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Rem nesciunt quisquam ex quam ducimus hic aliquam, reprehenderit totam id. Sed nobis qui debitis deserunt! Reiciendis quaerat est rem qui obcaecati asperiores minus placeat voluptatem magni reprehenderit dignissimos inventore dolore magnam quidem autem velit commodi pariatur cum, veritatis vero fuga voluptates nesciunt tenetur vitae? Nulla, voluptatum, non optio saepe obcaecati ea soluta dicta aperiam tempora dolorum sequi enim quibusdam modi neque distinctio commodi ex tempore porro sunt quis laborum ratione provident? Obcaecati modi laboriosam architecto aut provident ?</p>
        <motion.button variants={zoomInVariants} className='bg-yellow-500 hover:bg-white hover-text-black rounded-lg font-bold text-black' style={{padding:'12px 40px', marginTop:'20px'}}>READ MORE</motion.button>
      </motion.div>
    </div>
  )
}

export default About