import React from 'react'
import {motion} from 'framer-motion'
import { zoomInVariants, slideUpVariants } from './animation'
import { clients } from '../export'
const Testimonial = () => {
  return (
     <div id='clients' className='w-full '>
             <motion.div initial='hidden' whileInView='visible' variants={slideUpVariants} className='lg:w-[80%] w-[90%] flex flex-col justify-between items-center gap-5' style={{margin:'auto', padding:'60px 0px'}}>
               <motion.h1 variants={slideUpVariants} className='text-yellow-500 text-2xl'>TESTIMONIALS</motion.h1>
               <motion.h1 variants={slideUpVariants} className='text-white uppercase font-bold text-center text-[40px]'>WHAT OUR CLIENTS SAYS</motion.h1>
               <motion.div variants={slideUpVariants} className='w-30 h-1.5 bg-yellow-500'> </motion.div>
               <motion.div initial='hidden' whileInView='visible' variants={zoomInVariants} className='lg:w-full w-[90%] grid lg:grid-cols-3 grid-cols- justify-center items-start gap-8' style={{marginTop:'30px'}}>
               {clients.map((item, index)=>(
                <div key={index} className='flex flex-col justify-center items-center'>
                  <div className='border-2 border-white hover:bg-yellow-500' style={{paddingBottom:'100px', paddingTop:'30px'}}>
                    <p className='text-white hover:text-black text-lg text-center'>{item.about}</p>
                  </div>
                  <div className='flex flex-col justify-center items-center gap-[5px]'>
                    <img src={item.image} style={{marginTop:'-50px'}} />
                    <h1 className='text-white text-[27px] font-semibold uppercase'>{item.name}</h1>
                    <h1 className='text-yellow-500 text-[22px]'>{item.post}</h1>
                  </div>
                </div>
               ))}
               </motion.div>
       
             </motion.div>
       
           </div>
  )
}

export default Testimonial