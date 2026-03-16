import React from "react";
import { useSelector } from "react-redux";
const NumContainer=(props)=>{
    const number=useSelector(state=>state.number)
    const count=useSelector(state=>state.count)
    const sumnum=()=>{
        let sum=0
        number.forEach((ele)=>{
            sum+=ele.value
        })
        return sum
    }
    return (
        <>
        <div className='component'>
       <h1>Listing Numbers -{number.length}  Listing Sum-{sumnum()}</h1>
</div>
        </>
    )
}
export default NumContainer
