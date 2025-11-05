import React from 'react'
import {motion} from 'framer-motion'
import { slideUpVariants, zoomInVariants } from './animation'
import { allservices } from '../export'
const Service = () => {
  return (
    <div id='services' className='w-full bg-white'>
      <motion.div initial='hidden' whileInView='visible' variants={slideUpVariants} className='lg:w-[80%] w-[90%] flex flex-col justify-between items-center gap-5' style={{margin:'auto', padding:'60px 0px'}}>
        <motion.h1 variants={slideUpVariants} className='text-yellow-500 text-2xl'>SPECIAL OFFER</motion.h1>
        <motion.h1 variants={slideUpVariants} className='text-black uppercase font-bold text-center text-[40px]'>OUR BEST SERVICES</motion.h1>
        <motion.div variants={slideUpVariants} className='w-30 h-1.5 bg-yellow-500'> </motion.div>
        <motion.div initial='hidden' whileInView='visible' variants={zoomInVariants} className='w-full grid lg:grid-cols-3 grid-cols-1 justify-center items-start gap-5' style={{marginTop:'30px'}}>
          {allservices.map((item, index)=>(
            <motion.div variants={zoomInVariants} key={index} className='flex justify-center items-start gap-5' style={{padding:'32px'}}>
              <img src={item.icon} className='w-[70px] border-2 border-yellow-500 hover:bg-yellow-500 rounded-lg' style={{padding:'8px'}} />
              <div className='flex flex-col justify-center items-start gap-2'>
                <h1 className='text-xl font-bold text-black'>{item.title}</h1>
                <p className='text-[16px] text-gray-700 font-[400]'>{item.about}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </motion.div>

    </div>
  )
}

export default Service