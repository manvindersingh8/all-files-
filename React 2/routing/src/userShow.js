import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const Usershow = () => {
  const [user, setUser] = useState({});
  const { id } = useParams();
  useEffect(() => {
    setTimeout(() => {
        const xhr = new XMLHttpRequest();
         xhr.open('GET',`https://jsonplaceholder.typicode.com/users/${id}`)

    xhr.onload = function () {
      const result = JSON.parse(xhr.responseText);
      setUser(result);
    };

    xhr.onerror = function () {
      console.log("network error");
    };
    xhr.send();
    }, 200);
  },[id]);
  return (
    <div>
      <h2>Usershow {id}</h2>
      <p>
        {user.name}--{user.email}
      </p>
    </div>
  );
};
export default Usershow;
