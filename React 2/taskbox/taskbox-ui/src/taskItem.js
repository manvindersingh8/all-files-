import React, { useState } from "react";
import EditTasks from "./EditTask";
import axios from "axios";
const TaskItem = (props) => {
  const { _id, title, status, removeItem , editItem} = props;
  const [toggle, setToggle] = useState(false);
  const handleRemove = () => {
    const ask = window.confirm("Are you sure?");
    if (ask) {
      axios
        .delete(`http://localhost:3033/api/tasks/${_id}`)
        .then(() => {
          removeItem({ _id });
        })
        .catch((err) => {
          alert(err.message);
        });
    }
  };
  const handleToggle = () => {
    setToggle(!toggle);
  };
  return (
    <div>
      {toggle ? (
        <div>
          <EditTasks  id={_id} title={title} status={status} editItem={editItem} handleToggle={handleToggle}/>
          <button onClick={handleToggle}> Cancel</button>
        </div>
      ) : (
        <div>
          <h1>{title}</h1>
          <button onClick={handleToggle}>Edit</button>
          <button onClick={handleRemove}>Remove</button>
        </div>
      )}
    </div>
  );
};
export default TaskItem;
