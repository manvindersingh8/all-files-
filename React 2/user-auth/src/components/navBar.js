import React from "react";
import { Link, Route, Routes, useNavigate } from "react-router-dom";
import Home from "./home";
import Login from "./login";
import Register from "./register";
import Account from "./account";
const NavBar = (props) => {
  const { loggedIn, handleAuth } = props;
  const navigate = useNavigate();
  return (
    <div>
      <ul>
        <li>
          <Link to="/"> Home</Link>
        </li>
        {loggedIn ? (
          <>
            <li>
              <Link to="/account"> Account</Link>
            </li>
            <li>
              <Link
                onClick={() => {
                  localStorage.removeItem("token");

                  alert("You have been logged out");
                  navigate("/");
                  handleAuth();
                }}
              >
                {" "}
                Logout
              </Link>
            </li>
          </>
        ) : (
          <>
            <li>
              <Link to="/login"> Login</Link>
            </li>
            <li>
              <Link to="/register"> Register</Link>
            </li>
          </>
        )}
      </ul>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/register" element={<Register />}></Route>
        <Route
          path="/login"
          element={<Login handleAuth={handleAuth} />}
        ></Route>
        <Route path="/account" element={<Account />}></Route>
      </Routes>
    </div>
  );
};
export default NavBar;
