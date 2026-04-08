import React, { useState } from 'react'
import Login from './components/Login'
import { useAuth } from './context/AuthContext'
import {Link, Route, Routes } from 'react-router-dom';
import Homepage from './pages/Homepage';
import ProtectedRoute from './components/ProtectedRoute';
import Points from './pages/Scoreboard';
import Settings from './pages/Settings';
import Scoreboard from './pages/Scoreboard';
import Redeempoints from './pages/Redeempoints';
import Help from './pages/Help';

const App = () => {
 
  const {user} = useAuth();



  return (
  

       
            <Routes>
    <Route path='/' element={<Login/>}></Route>
    <Route path='/Homepage' element={<ProtectedRoute><Homepage/></ProtectedRoute>}></Route>
    <Route path='/scoreboard' element={<Scoreboard/>}></Route>
    <Route path='/settings' element={<Settings/>}></Route>
    <Route path="/redeempoints" element={<Redeempoints/>}></Route>
    <Route path="/help" element={<Help/>}></Route>
  </Routes>
      

   
  )
}

export default App