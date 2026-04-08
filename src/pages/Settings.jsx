import React from 'react'
import Navbar from '../components/Navbar'

const Settings = () => {
  return (

    
    <div className='min-h-dvh flex flex-col    bg-[#0d1117] text-white'>
      <Navbar/>

      <div className='flex flex-col justify-center mt-15  items-center gap-4 text-center p-8'>
        
        {/* Icon */}
        <div className='text-5xl mb-2'>⚙️</div>

        {/* Heading */}
        <h1 className='text-4xl font-extrabold tracking-tight'>
          Coming <span className='text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500'>Soon</span>
        </h1>

        {/* Subtext */}
        <p className='text-gray-400 text-sm max-w-xs'>
          Settings is under construction. Check back soon.
        </p>

        {/* Animated dots */}
        <div className='flex gap-2 mt-4'>
          <span className='w-2 h-2 rounded-full bg-blue-500 animate-bounce [animation-delay:0ms]'></span>
          <span className='w-2 h-2 rounded-full bg-purple-500 animate-bounce [animation-delay:150ms]'></span>
          <span className='w-2 h-2 rounded-full bg-blue-500 animate-bounce [animation-delay:300ms]'></span>
        </div>

      </div>

    </div>
  )
}

export default Settings