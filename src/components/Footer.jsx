import React from 'react'
import { Github, Twitter, Mail } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="relative z-20 bg-white/[0.05] backdrop-blur-xl border-t border-white/10 text-white">

      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* BRAND */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <img src="../src/assets/logo.png" className="h-10 w-10 object-contain" />
            <h2 className="text-xl font-semibold">QuizArena</h2>
          </div>
          <p className="text-gray-400 text-sm">
            Challenge your mind with fast-paced quizzes. Improve your thinking,
            track progress, and compete with others.
          </p>
        </div>

        {/* LINKS */}
        <div>
          <h3 className="font-semibold mb-3">Resources</h3>
          <ul className="flex flex-col gap-2 text-gray-300 text-sm">
            <li className="hover:text-white cursor-pointer">Homepage</li>
            <li className="hover:text-white cursor-pointer">Community</li>
            <li className="hover:text-white cursor-pointer">Leaderboard</li>
            <li className="hover:text-white cursor-pointer">Support</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="font-semibold mb-3">Connect</h3>
          <div className="flex gap-4 text-gray-300">
            <Github className="cursor-pointer hover:text-white transition"/>
            <Twitter className="cursor-pointer hover:text-white transition"/>
            <Mail className="cursor-pointer hover:text-white transition"/>
          </div>
          <p className="text-gray-400 text-sm mt-4">
            Stay updated with new quizzes and features.
          </p>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-white/10 text-center text-gray-400 text-sm py-4">
        © {new Date().getFullYear()} QuizArena. All rights reserved.
      </div>

    </footer>
  )
}

export default Footer