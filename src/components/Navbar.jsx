"use client"
import Hamburger from 'hamburger-react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { CircleUserRound } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

export const Navbar = () => {

const navigate = useNavigate();
  const [openhamburger, setopenhamburger] = useState(false);
  const [open, setopen] = useState(false);
  const { userlogin,logout } = useAuth(); 

  const handlelogout=()=>{
  logout();
  navigate("/");
 }
  return (
    <div className="relative z-30 w-full">

      {/* 🔥 NAVBAR BAR */}
      <div className="flex justify-between fixed w-full items-center px-4 md:px-8 py-5 
        bg-white/[0.05] backdrop-blur-xl 
        border-b border-white/10">

        {/* LOGO */}
        <div className="flex items-center gap-2 text-xl font-bold">
         
          <span className="text-white cursor-pointer" onClick={()=>{
            navigate("/")
          }}>
            QuizArena
          </span>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex  items-center gap-4">

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center gap-6 text-sm text-gray-300">

            <Link to="/redeempoints" className="hover:text-white transition">
              Redeem Points
            </Link>

            <Link to="/scoreboard" className="hover:text-white transition">
              Scoreboard
            </Link>

            <Link to="/settings" className="hover:text-white transition">
              Settings
            </Link>

            <Link to="/help" className="p-3 rounded-lg bg-white/10 hover:bg-white/20">
            Help
          </Link>
           <Link to="/homepage" className="p-3 rounded-lg bg-white/10 hover:bg-white/20">
            Take Quiz
          </Link>

            {/* PROFILE BUTTON */}
            <div
              onClick={() => setopen(prev => !prev)}
              className="flex items-center gap-2 cursor-pointer 
              bg-white/10 px-3 py-2 rounded-full 
              hover:bg-white/20 transition">

              <CircleUserRound className="text-green-400" size={20}/>
              <span>{userlogin?.user || "Guest"}</span>
            </div>

          </div>

          

        </div>
        
      </div>
      {/* MOBILE HAMBURGER */}
          <div className="md:hidden fixed top-3 right-3 z-50">
            <Hamburger
              toggled={openhamburger}
              toggle={setopenhamburger}
              size={26}
              color="white"
             
              
             
            />
          </div>

      {/* 🔥 MOBILE MENU */}
      <div className={`fixed top-0 right-0 h-full w-[70vw] md:hidden
        bg-white/[0.08] backdrop-blur-2xl
        border-l border-white/10
        transition-transform duration-300 z-10
        ${openhamburger ? "translate-x-0" : "translate-x-full"}`}>

          

        {/* USER */}
        <div className="p-3 border-b border-white/10">
          <h2 className="text-white font-semibold">
            {userlogin?.user || "Guest"}
          </h2>
          <p className="text-gray-400 text-sm">Active</p>
        </div>

        {/* LINKS */}
        <ul className="flex flex-col gap-3 p-4 text-white">
          
         <Link to="/homepage" className="p-3 rounded-lg bg-white/10 hover:bg-white/20">
            Take Quiz
          </Link>

          <Link to="/scoreboard" className="p-3 rounded-lg bg-white/10 hover:bg-white/20">
            Scoreboard
          </Link>

          <Link to="/redeempoints" className="p-3 rounded-lg bg-white/10 hover:bg-white/20">
            Redeem points
          </Link>

          <Link to="/settings" className="p-3 rounded-lg bg-white/10 hover:bg-white/20">
            Settings
          </Link>

          <Link to="/help" className="p-3 rounded-lg bg-white/10 hover:bg-white/20">
            Help
          </Link>

        </ul>

        {/* LOGOUT */}
        {userlogin && (
          <button
            onClick={handlelogout}
            className=" absolute bottom-6 left-4 right-4 
            bg-red-500 hover:bg-red-600 
            rounded-lg py-3 text-white transition">
            Logout
          </button>
        )}
      </div>

      {/* 🔥 PROFILE DROPDOWN */}
      {open && (
        <div className="absolute right-4 top-16 w-[220px]
          bg-white/[0.08] backdrop-blur-xl
          border border-white/10 rounded-xl p-4 z-40">

          <h2 className="text-white text-center mb-3">
            {userlogin?.user}
          </h2>

          <button
            onClick={handlelogout}
            className="w-full cursor-pointer bg-green-500 hover:bg-green-600 
            rounded-lg py-2 text-white transition">
            Logout
          </button>
        </div>
      )}

    </div>
  )
}

export default Navbar