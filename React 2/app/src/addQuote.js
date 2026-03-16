import React from "react";
import Form from "./form";
const AddQuote=(props)=>{
    const {addQuote}=props
    const formSubmission =(data)=>{
        addQuote(data)
    }
    return (
        <div>
            <Form formSubmission={formSubmission}/>
        </div>
    )
}
export default AddQuote