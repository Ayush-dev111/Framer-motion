import React from 'react'
import {motion, scale} from 'motion/react'
const Drag = () => {
  return (
    <div>
        <motion.div
        className='bg-blue-700 w-32 h-32 rounded-lg shadow-lg mt-2'
        drag
        whileDrag={{
            scale: 0.8
        }}

        dragConstraints={{
            left:0,
            top:0,
            right:1000,
            bottom:400
        }}
        // dragDirectionLock= 'true'
        >

        </motion.div>
    </div>
  )
}

export default Drag