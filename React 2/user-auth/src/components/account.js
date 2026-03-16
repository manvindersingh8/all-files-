import React,{useState,useEffect, use} from "react";
import App from "../app";
import axios from "axios";
const Account=()=>{
    const [user,setUser]=useState({})
    useEffect(()=>{
        axios.get('http://localhost:5000/users/account',{
            headers:{
                'Authorization':localStorage.getItem('token')
            }
        }).then((response)=>{
            const result=response.data
            setUser(result)
        }).catch((err)=>{
            console.log(err.message)
        })
    },[])
    return (
        <div>
            <h1>Account</h1>
            <h3>Name--{user.username}</h3>
            <h4>Email--{user.email}</h4>
        </div>
    )
}
export default Account