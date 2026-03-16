import React from "react";
import { useDispatch } from "react-redux";
import { generateNum , generatePlusTwo, remove} from "../store/actions";
const Buttons=(props)=>{
    const dispatch=useDispatch()
    const handleGenerate=()=>{
        let num=Math.round(Math.random()*100)
        dispatch(generateNum(num))
    }
    const handlePlustwo=()=>{
        dispatch(generatePlusTwo())
    }
    const handleRemove=()=>{
        dispatch(remove())
    }
   

    return (
        
        <>
         <div className='btns'>
            <button className='btn' onClick={handleGenerate}>Generate</button>
        <button className='btn' onClick={handlePlustwo}>+2</button>
        <button  className='btn' onClick={handleRemove}>Remove All</button>
         </div>
        
        </>
    )
}
export default Buttons