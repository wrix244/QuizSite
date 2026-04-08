import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Hamburger from 'hamburger-react'

import { CircleUserRound } from 'lucide-react';
import bg from "../assets/minimalbg.jpg"
import { useAuth } from '../context/AuthContext';

const Scoreboard = () => {
  const { userlogin } = useAuth();
const scores = JSON.parse(localStorage.getItem("scores")) || [];


const best = scores.length? Math.max(...scores.map(s=>s.score)):0;
const avg = scores.length? Math.round(scores.reduce((sum, s)=> sum+s.score, 0)/ scores.length) : 0;
const latesttime = scores.length? scores[scores.length-1].timeTaken:0;
  return (
    <div className='min-h-[100dvh] flex flex-col justify-between bg-[#0d1117] bg-cover bg-center' style={{backgroundImage: `url(${bg})`}}>

  <Navbar/>

  <main className='flex flex-col items-center justify-center flex-1 p-6 text-white gap-8'>
    
    {/* Title */}
    <h1 className='text-3xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500'>
      ScoreBoard
    </h1>

    {/* Table */}
    <div className='w-full max-w-2xl rounded-xl overflow-hidden border border-blue-500/30 shadow-[0_0_60px_rgba(59,130,246,0.2)]'>
      
      {/* Header Row */}
      <div className='grid grid-cols-4 text-center bg-blue-950/40 text-blue-300 text-sm font-semibold'>
        <span className='py-3 px-2'>Player (You)</span>
        <span className='py-3 px-2'>Best Score</span>
        <span className='py-3 px-2'>Avg Score</span>
        <span className='py-3 px-2'>Time Taken</span>
      </div>

      {/* Divider */}
      <div className='h-px bg-blue-500/20'></div>

      {/* Data Row */}
      <div className='grid grid-cols-4 text-center bg-white/5 backdrop-blur-sm text-white text-sm'>
        <span className='py-4 px-2 font-semibold text-blue-300'>{userlogin?.user}</span>
        <span className='py-4 px-2'>{best}</span>
        <span className='py-4 px-2'>{avg}</span>
        <span className='py-4 px-2'>{latesttime} sec</span>
      </div>

    </div>
  </main>

  <Footer />
</div>
  )
}

export default Scoreboard