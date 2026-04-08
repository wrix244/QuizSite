import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const Redeempoints = () => {
  return (
    <div className='min-h-screen flex flex-col bg-linear-to-br from-[#020617] via-[#0f172a] to-black text-white'>
      
      <Navbar  />

      <div className='flex-1 flex flex-col mt-15  items-center justify-center gap-4 text-center p-8'>
        
        <div className='text-5xl mb-2'>🎁</div>

        <h1 className='text-4xl font-extrabold tracking-tight'>
          Coming <span className='text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500'>Soon</span>
        </h1>

        <p className='text-gray-400 text-sm max-w-xs'>
          Redeem points is under construction. Check back soon.
        </p>

        <div className='flex gap-2 mt-4'>
          <span className='w-2 h-2 rounded-full bg-blue-500 animate-bounce [animation-delay:0ms]'></span>
          <span className='w-2 h-2 rounded-full bg-purple-500 animate-bounce [animation-delay:150ms]'></span>
          <span className='w-2 h-2 rounded-full bg-blue-500 animate-bounce [animation-delay:300ms]'></span>
        </div>

      </div>

      <Footer />
    </div>
  )
}

export default Redeempoints