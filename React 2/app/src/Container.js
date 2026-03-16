import React ,{useState,useEffect} from "react";
import List from "./list";
import AddQuote from "./addQuote";
const Container=(props)=>{
    const [quotes,setQuotes]=useState([])
    const addQuote=(quote)=>{
        const result= [quote,...quotes]
         setQuotes(result)
    }
    const removeQuote=(id)=>{
        const result=quotes.filter((ele)=>{
            return ele.id !== id
        })
        setQuotes(result)
    }
    const editQuote=(quote)=>{

        const result= quotes.map((ele)=>{
            if(ele.id===quote.id){
                return {...ele,...quote}
            }
            return {...ele}
        })
        setQuotes(result)
    }

    useEffect(()=>{
        const result=JSON.parse(localStorage.getItem('quotes'))||[]
        setQuotes(result)
    },[])
    useEffect(()=>{
        localStorage.setItem('quotes',JSON.stringify(quotes))
        
    },[quotes])
    return (
        <div>
            
            <List quotes={quotes} removeQuote={removeQuote} editQuote={editQuote} />
            <AddQuote addQuote={addQuote} />
        </div>
    )
}
export default Container