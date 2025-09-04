import React from 'react'
import {motion} from 'motion/react'
const directions = () => {
  return (
    <div>
        <motion.div
      className='bg-amber-600 w-48 h-48 rounded-lg shadow-lg mt-5'
       animate={{
         x: [0,800, 800,0,0],
         y: [0, 0, 300, 300, 0],
         }}
         
         transition={{
          duration:4,
          repeat: Infinity,
          delay:2,
          ease: "anticipate"
         }}
      >
      </motion.div>
    </div>
  )
}

export default directions