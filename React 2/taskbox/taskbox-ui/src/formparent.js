import React,{useState} from "react";
import axios from "axios";
import Form from "./Form";

const FormParent=(props)=>{
    const [isSaved,setIsSaved]=useState(false)
    const {addItem}=props
    const formSubmit=(task)=>{
        axios.post('http://localhost:3033/api/tasks',task)
        .then((response)=>{
            const result=response.data
            addItem(result)
            setIsSaved(true)
            
        })
        .catch((err)=>{
            alert(err.message)
        })
    }
    return (
        <div>
            <Form formSubmit={formSubmit} isSaved={isSaved}/>
        </div>
    )
}
export default FormParent