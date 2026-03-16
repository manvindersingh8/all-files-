import React, { use, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = (props) => {
  const {handleAuth}=props

   
    const navigate=useNavigate()

  const [email, setEmail] = useState("");
  const [password, setpassword] = useState("");
  const [errors,setErrors]=useState({})


  const handleChange = (e) => {
    const { value, name } = e.target;
    if (name === "email")setEmail(value)
    else if (name === "password") setpassword(value)
};
  const handleFormSubmit = (e) => {
    e.preventDefault();
   const newErrors={}
   if(!email) newErrors.email='Enter Registered Email'
   if(!password) newErrors.password="Enter password "
    setErrors(newErrors)
   if(Object.keys(newErrors).length==0){
    const formData={
        email:email,
        password:password
    }
    axios.post("http://localhost:5000/users/login",formData)
    .then((response)=>{
        const result=response.data
        alert('logged in successfully')
        localStorage.setItem('token',result.token)
        navigate('/')
        handleAuth()
        
    })
    .catch((err)=>{
        alert(err.message)
    })
   }

  };
  return (
    <div>
      <div>
        <h1>Login</h1>
        <form onSubmit={handleFormSubmit}>
          <input
            type="email"
            name="email"
            value={email}
            placeholder="Enter email"
            onChange={handleChange}
          ></input>
          {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
          <br></br>
          <input
            type="password"
            name="password"
            value={password}
            placeholder="Enter password"
            onChange={handleChange}
          ></input>
          {errors.password && <p style={{ color: "red" }}>{errors.password}</p>}
          <br></br>
          <input type="submit"></input>
        </form>
      </div>
    </div>
  );
};
export default Login;
