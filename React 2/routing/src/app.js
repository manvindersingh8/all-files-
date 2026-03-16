import React from "react";
import { Link, Route ,Routes} from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import Userlist from "./UserList";
import Usershow from "./userShow";

const App = (props) => {
  return (
    <div>
      <h1>React Routing</h1>
      <li>
        <Link to="/">Home</Link>
      </li>
      <li>
        <Link to="/About">About</Link>
      </li>
      <li>
        <Link to="/Contact">Contact</Link>
      </li>
      <li>
        <Link to='/Users'>Users</Link>
      </li>
      <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/About" element={<About />} />
  <Route path="/Contact" element={<Contact />} />
  <Route path="/Users" element={<Userlist />} />
  <Route path="/Users/:id" element={<Usershow />} />
</Routes>
    </div>
  );
};
export default App;
