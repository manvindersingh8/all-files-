import React,{useState,useEffect} from "react";
import NavBar from "./components/navBar";





const App=(props)=>{
    const [loggedIn,setLoggedIn]=useState(false)
    const handleAuth=()=>{
        setLoggedIn(!loggedIn)
    }
    useEffect(()=>{
        if(localStorage.getItem('token')){
            handleAuth()
        }
    },[])
    return (
        <div>
            <h1>User Auth</h1>
            <NavBar loggedIn={loggedIn} handleAuth={handleAuth}/>
            
            
           
        </div>
    )
}
export default App