import React from 'react'
import {motion} from 'framer-motion'
import { zoomInVariants, slideUpVariants } from './animation'
const Contact = () => {
  return (
     <div id='contact' className='w-full bg-white'>
      <div className='lg:w-[80%] w-[90%] flex lg:flex-row flex-col justify-between items-start gap-12.5' id='about'  style={{margin:'auto', padding:'60px 0'}}>
          <motion.div initial='hidden' whileInView='visible' variants={slideUpVariants} className='lg:w-[60%] w-full flex flex-col justify-center items-start gap-6'>
            <motion.h1 variants={slideUpVariants} className='text-yellow-500 text-2xl '>CONTACT US</motion.h1>
            <motion.h1 variants={slideUpVariants} className='text-black uppercase text-[40px] font-bold'>reach us for any query</motion.h1>
            <div className='w-30 h-1.5 bg-yellow-500 '></div>
            <p className='text-3xl italic text-gray-600 'style={{marginTop:'60px'}}>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quis laborum omnis quisquam eos beatae doloribus repellendus totam delectus.</p>
          </motion.div>
          <motion.div initial='hidden' whileInView='visible' variants={slideUpVariants} className='lg:w-[40%] w-full flex-col justify-center items-start gap-6'>
           <motion.form initial='hidden' whileInView='visible' variants={zoomInVariants} className='flex flex-col justify-center items-start gap-4 w-full'>
            <input type="text" placeholder='Enter Fullname' className='border-[2px] border-black text-black rounded-lg w-full' style={{padding:'12px 24px'}}/>
            <input type="text" placeholder='Enter Email' className='border-[2px] border-black text-black rounded-lg w-full' style={{padding:'12px 24px'}}/>
            <input type="text" placeholder='Enter Mobile Number' className='border-[2px] border-black text-black rounded-lg w-full' style={{padding:'12px 24px'}}/>
            <textarea placeholder='Enter your message' id='' rows='4' className='border-[2px] border-black text-black rounded-lg w-full' style={{padding:'12px 24px'}}></textarea>
            <motion.button variants={zoomInVariants} className='bg-yellow-500 hover:bg-black hover:text-white text-black font-bold rounded-lg w-full' style={{padding:'16px 40px'}}>
              SUBMIT
            </motion.button>
           </motion.form>
          </motion.div>
        </div>
     </div>
  )
}

export default Contact