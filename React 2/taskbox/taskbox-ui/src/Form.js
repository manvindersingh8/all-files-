import React,{useState,useEffect} from "react";

const Form=(props)=>{
     const {formSubmit,isSaved,id,title:taskTitle,status:taskStatus}=props
    const [title,setTitle]=useState(taskTitle?taskTitle:'')
    const [checked,setChecked]=useState(taskStatus?taskStatus:false)
    
   
  useEffect(() => {
    setTitle(taskTitle || '')
    setChecked(taskStatus || false)
}, [taskTitle, taskStatus])
    const handleChange=(e)=>{
        const {name,value,checked}=e.target
        if(name==='title'){
            setTitle(value)
        }else if(name==='check'){
            setChecked(checked)
        }
    }
    const handleSubmit=(e)=>{
        e.preventDefault()
        const formData={
            
            title:title,
            status:checked
        }
        
        formSubmit(formData)

        setTitle('')
        setChecked(false)
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <label>Title</label> <br></br>
                <input name="title" type="text" value={title} onChange={handleChange}></input> <br></br>
                <input name="check" type="checkbox" checked={checked} onChange={handleChange}></input> <br></br>
                <label>completed</label><br></br>
                <input type="submit" value='save'></input>
            </form>

        </div>
    )
}
export default Form