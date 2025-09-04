import React from 'react'
import {motion} from 'motion/react'
const Hover = () => {
  return (
    <div>
        <motion.div
        className='bg-green-700 w-32 h-32 rounded-lg shadow-lg mt-2'
        whileHover={{
            backgroundColor: "red",
        }}
        whileTap={{
            scale: 0.8
        }}
        >

        </motion.div>
    </div>
  )
}

export default Hover