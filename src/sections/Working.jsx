import React from 'react'
import {motion} from 'framer-motion'
import { slideUpVariants, zoomInVariants } from './animation'
import { planning } from '../export'

const Working = () => {
  return (
    <div id='working' className='w-full bg-white'>
         <motion.div initial='hidden' whileInView='visible' variants={slideUpVariants} className='lg:w-[80%] w-[90%] flex flex-col justify-between items-center gap-5' style={{margin:'auto', padding:'60px 0px'}}>
           <motion.h1 variants={slideUpVariants} className='text-yellow-500 text-2xl'>STEP BY STEP</motion.h1>
           <motion.h1 variants={slideUpVariants} className='text-black uppercase font-bold text-center text-[40px]'>HOW IT'S WORKING</motion.h1>
           <motion.div variants={slideUpVariants} className='w-30 h-1.5 bg-yellow-500'> </motion.div>
           <motion.div initial='hidden' whileInView='visible' variants={zoomInVariants} className='w-full grid lg:grid-cols-4 grid-cols- justify-center items-start gap-5' style={{marginTop:'30px'}}>
            {planning.map((item, index)=>(
              <div key={index} className='flex flex-col justify-center items-center gap-5 border-2 border-yellow-500 rounded-mg p-6' style={{padding:'18px'}}>
                <div className='h-20 w-20 bg-yellow-500 hover:bg-black rounded-full flex items-center justify-center'>
                     <item.icon className='size-[50px] text-black  hover:fill-white p-4 rounded-full cursor-pointer'/>
                </div>
                <h1 className='text-2xl font-bold uppercase text-black'>{item.title}</h1>
                <p className='text-[20px] text-center text-gray-600'>{item.about}</p>
             
              </div>
            ))}
           </motion.div>
   
         </motion.div>
   
       </div>
  )
}

export default Working