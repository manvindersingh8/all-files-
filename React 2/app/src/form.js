import React ,{use, useState} from "react";
import {v4 as uuidv4} from 'uuid'

const Form=(props)=>{
    const{id:slno,name:author,body:quote,handletoggle}=props
    
    const [name,setName]=useState(author?author:'')
    const [body,setBody]=useState(quote?quote:'')
    const {formSubmission}=props
    const nameChange=(e)=>{
        setName(e.target.value)
    }
    const bodyChange=(e)=>{
        setBody(e.target.value)
    }
    const handleSubmit=(e)=>{
        e.preventDefault()
        const formData={
            id: slno ? slno : uuidv4(),
            name:name,
            body:body
        }
        formSubmission(formData)
        if(handletoggle){
            handletoggle()
        }
        setName('')
        setBody('')
    }

    return (
        <div>
            <h2>Add Quote Form</h2>
            <form onSubmit={handleSubmit}>
                    <label>Name</label><br></br>
                    <input type="text" value={name} onChange={nameChange}></input> <br></br>

                    <label>Quote</label><br></br>
                    <textarea value={body} onChange={bodyChange}></textarea><br></br>
                    <input type="submit" value='save'></input>
            </form>

        </div>
    )
}
export default Form