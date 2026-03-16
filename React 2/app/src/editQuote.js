import React from "react";
import Form from "./form";
const EditQuote=(props)=>{
    const {id,name,body,editQuote,handletoggle}= props
    const formSubmission=(formData)=>{
        editQuote(formData)
    }
    return (
        <div>
            Edit Quote
        <Form id={id} name={name} body={body} formSubmission={formSubmission} handletoggle={handletoggle}/>
        </div>
    )
}
export default EditQuote