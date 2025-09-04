import React from 'react'
import {motion} from 'motion/react'
import Directions from './pages/directions'
import Drag from './pages/Drag'
import Hover from './pages/Hover'
import Scroll from './pages/Scroll'
const App = () => {
  return (
    <div className='h-full w-full bg-gray-800'>
      {/* <Directions/> */}
      {/* <Drag/> */}
      {/* <Hover/> */}
      <Scroll/>
    </div>
  )
}

export default App