import { User } from "lucide-react";
import { useEffect, useState } from "react";
import { useContext } from "react";
import { createContext } from "react";
import { Navigate, useNavigate } from "react-router-dom";
// import Login from "../components/Login";


export const AuthContext = createContext(null);
export const AuthProvider = ({children}) =>{

    const [userlogin, setuser] = useState(null);
    const [authloader, setauthloader] = useState(false);
    
   


   

    useEffect(()=>{
     const Saved = localStorage.getItem("user")
    if(Saved){
        setuser(JSON.parse(Saved));
        console.log("Saved",Saved)
          
    }
   setauthloader(false);
   console.log("Auth Loader",authloader)
    },[])

    const login = (userobj) =>{
     
        setuser(userobj);
         
         localStorage.setItem('user',JSON.stringify(userobj))
         console.log("saved",userlogin)
         setauthloader(false);
         
   
     
      
      
    }

    const logout = () => {
        setuser(null)
        console.log("logged out",userlogin)
       localStorage.removeItem("user");
       setauthloader(false);
        
       
        
       
     
    }
 
   

 

    return(
        <AuthContext.Provider 
        value=
        {{
      userlogin,
      login,
      logout,
      authloader,
      
      
      
      


        }}
        >
       {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    return useContext(AuthContext)
}