export const addNumber=()=>{
    return {
        type:'ADDNUM'
    }
}
export const generateNum=(num)=>{
    return {
        type:'GENERATE',
        payload:num
    }
}
export const generatePlusTwo=()=>{
    return {
        type:'GENERATEPLUSTWO'
        
    }
}
export const remove=()=>{
    return {
        type:'REMOVEALL'
        
    }
}

export const increment=(id)=>{
    return {
        type:'INCREMENT',
        payload:id
    }
}
export const decrement=(id)=>{
    return {
        type:'DECREMENT',
        payload:id
    }
}
export const removesingle=(id)=>{
    return {
        type:'REMOVESINGLE',
        payload:id
    }
}