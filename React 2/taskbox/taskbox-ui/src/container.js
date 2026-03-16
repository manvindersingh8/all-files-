import React,{useEffect, useState} from "react";
import FormParent from "./formparent";
import List from "./List"
import axios from 'axios'
const Container=(props)=>{
    const [tasks,setTasks]=useState([])
    useEffect(()=>{
        axios.get('http://localhost:3033/api/tasks')
        .then((response)=>{
            
            const result=response.data
            console.log(response.data)
            setTasks(result)
        })
        .catch((err)=>{
            alert(err.message)
        })

    },[])
    const addItem = (task) => {
    setTasks(prev => [...prev, task])
}
    const removeItem=(task)=>{
        const result=tasks.filter((ele)=>{
            return ele._id !== task._id
        })
        setTasks(result)

    }
    const editItem = (task) => {
    const result = tasks.map((ele) => {
        if (task._id === ele._id) {
            return { ...ele, ...task }
        } else {
            return ele
        }
    })
    setTasks(result)
}
    return (
        <div>
            <List tasks={tasks} removeItem={removeItem} editItem={editItem}/>
           <FormParent addItem={addItem} />
            

        </div>
    )
}
export default Container