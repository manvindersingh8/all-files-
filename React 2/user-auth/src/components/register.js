import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate(); // correct way in v6

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { value, name } = e.target;

    if (name === "name") setName(value);
    else if (name === "email") setEmail(value);
    else if (name === "password") setPassword(value);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!name) newErrors.name = "Name is required";
    if (!email) newErrors.email = "Email is required";
    if (!password) newErrors.password = "Password is required";

    setErrors(newErrors);

   
    if (Object.keys(newErrors).length === 0) {
      const formData = {
        username: name,
        email: email,
        password: password,
      };

      axios
        .post("http://localhost:5000/users/register", formData)
        .then((response) => {
          alert("Successfully created account");
          navigate("/login"); 
        })
        .catch((err) => {
          if (err.response && err.response.data) {
            alert(err.response.data.error || "Registration failed");
          } else {
            alert("Something went wrong");
          }
        
        });
    }
  };

  return (
    <div>
      <h1>Register with us</h1>

      <form onSubmit={handleFormSubmit}>
        <input
          type="text"
          name="name"
          value={name}
          placeholder="Enter name"
          onChange={handleChange}
        />
        {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}

        <br />

        <input
          type="email"
          name="email"
          value={email}
          placeholder="Enter email"
          onChange={handleChange}
        />
        {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}

        <br />

        <input
          type="password"
          name="password"
          value={password}
          placeholder="Enter password"
          onChange={handleChange}
        />
        {errors.password && <p style={{ color: "red" }}>{errors.password}</p>}

        <br />

        <input type="submit" />
      </form>
    </div>
  );
};

export default Register;