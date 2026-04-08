import React from 'react'
import { useAuth } from '../context/AuthContext'

import { Navigate } from 'react-router-dom';

import { DotLottieReact } from '@lottiefiles/dotlottie-react';

const ProtectedRoute = ({children}) => {
const {userlogin,authloader} = useAuth();

if(authloader){
  return <DotLottieReact/>
}



 if(!userlogin){

     return <Navigate to="/" replace  />
  }

 return children;
};



export default ProtectedRoute