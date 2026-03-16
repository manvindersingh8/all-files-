import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Userlist = (props) => {
  const [list, setList] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    setTimeout(() => {
      const xhr = new XMLHttpRequest();
      xhr.open("GET", "https://jsonplaceholder.typicode.com/users");

      xhr.onload = function () {
        const data = JSON.parse(xhr.responseText);
        setList(data);
        setLoading(false);
      };
      xhr.onerror = function () {
        setError("Network Error");
        setLoading(false);
      };
      xhr.send();
    }, 500);
  }, []);
  return (
    <div>
      <h2>Userlist - {list.length}</h2>

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      <ol>
        {
            list.map((ele)=>{
             return  <li key={ele.id}><Link to={`/Users/${ele.id}`}>{ele.name}</Link></li> 
            })
        }
      </ol>
    </div>
  );
};

export default Userlist;
