import React, { useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import "./login.css";
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { Brain } from 'lucide-react';

const Login = () => {
  const { login, userlogin } = useAuth()
  const navigate = useNavigate();

  const [user, setuser] = useState("")
  const [usermail, setusermail] = useState("")
  const [status, setstatus] = useState(null);
  const [submitcheck, setsubmitcheck] = useState(false)
  const [loader, setloader] = useState(false);

  const isDisabled = !user || !usermail;

  const handlelogin = () => {
    setsubmitcheck(true);
    console.log("Clicked");

    if (isDisabled) {
      setstatus("Fill in both Fields");
      return;
    }

    if (user.length < 4) {
      setstatus("Username Must be atleast 5 Character");
      return;
    }

    const userobj = { user, usermail }
    console.log(userobj)
    login(userobj);

    setstatus("Logging You In")
    setloader(true);

    setTimeout(() => {
      navigate("/Homepage");
    }, 3000)
  };

  useEffect(() => {
    if (userlogin) navigate("/Homepage");
  }, [userlogin, navigate]);

  useEffect(() => {
    if (loader) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => { document.body.style.overflow = "auto"; };
  }, [loader]);

  return (
    <div className='min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#020617] via-[#0f172a] to-black overflow-hidden relative px-4'>

      {/* BACKGROUND GLOW */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute w-[500px] h-[500px] bg-blue-500/20 blur-[140px] top-[-150px] left-[-150px]" />
        <div className="absolute w-[400px] h-[400px] bg-purple-500/20 blur-[120px] bottom-[-100px] right-[-100px]" />
      </div>

      {/* CARD */}
      <div className='relative z-10 w-full max-w-md bg-white/[0.05] backdrop-blur-2xl border border-white/10 rounded-3xl p-8 shadow-[0_30px_100px_rgba(0,0,0,0.8)]'>

        {/* LOGO */}
        <div className='flex flex-col items-center gap-2 mb-8'>
          <div className='w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center'>
            <Brain className='text-blue-400' size={28} />
          </div>
          <h1 className='text-2xl font-bold text-white'>QuizArena</h1>
          <p className='text-gray-400 text-sm'>Sign in to your account</p>
        </div>

        {/* ERROR */}
        {submitcheck && status && (
          <div className='mb-4 px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center'>
            {status}
          </div>
        )}

        {/* INPUTS */}
        <div className='flex flex-col gap-4'>

          <div className='flex flex-col gap-1'>
            <label className='text-gray-400 text-sm'>Username</label>
            <input
              type="text"
              value={user}
              onChange={(e) => setuser(e.target.value)}
              placeholder='Enter your username'
              className='w-full bg-white/5 border  border-white/10 rounded-xl px-4 py-3 text-white placeholder-white focus:outline-none focus:border-blue-500/50 transition '
            />
          </div>

          <div className='flex flex-col gap-1'>
            <label className='text-gray-400 text-sm'>Email</label>
            <input
              type="text"
              value={usermail}
              onChange={(e) => setusermail(e.target.value)}
              placeholder='Enter your email'
              className='w-full  bg-white/5 f border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white focus:outline-none focus:border-blue-500/50 transition'
            />
          </div>

          <button
            onClick={handlelogin}
            disabled={loader}
            className={`mt-2 w-full flex items-center justify-center gap-2 px-6 py-3
            bg-gradient-to-r from-blue-500 to-purple-600
            rounded-xl font-semibold text-white
            hover:scale-[1.02] transition
            shadow-[0_0_30px_rgba(59,130,246,0.3)]
            ${loader ? "opacity-60 cursor-not-allowed" : "cursor-pointer"}`}
          >
            {loader ? (
              <DotLottieReact
                src="https://lottie.host/60b6cd1d-3a43-4058-8ac7-5088c1d8a81d/k5ZWWHhJss.lottie"
                loop
                autoplay
                style={{ width: 40, height: 20 }}
              />
            ) : "Login"}
          </button>

        </div>

      </div>
    </div>
  )
}

export default Login