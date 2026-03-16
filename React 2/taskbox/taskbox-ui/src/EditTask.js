import React from "react";
import axios from "axios";
import Form from "./Form";


const EditTasks = (props) => {
  const { id, title, status,editItem ,handleToggle} = props;
  const formSubmit=(task)=>{
    axios.put(`http://localhost:3033/api/tasks/${id}`,task)
    .then(()=>{
    editItem({ ...task, _id: id })   // manually update
    handleToggle()
})
    .catch((err)=>{
        alert(err.message)
    })
  }
  return (
    <div>
      <h2>Edit</h2>
      <Form id={id} title={title} status={status} formSubmit={formSubmit}/> 
    </div>
  );
};
export default EditTasks;
