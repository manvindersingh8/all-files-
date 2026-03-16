import React from "react";
import Item from "./item";

const List =(props)=>{
    const {quotes,removeQuote,editQuote}=props
    return (
        <div>
            {
                quotes.length === 0 ? (
                    <div>
                        <h3>No Quotes yet</h3>
                        <b>Please add your first Quote</b>
                    </div>
                ) : (
                    <div>
                        <h3>Quotes - {quotes.length} </h3>
                        
                    </div>
                )
            }
            {
                quotes.map((ele)=>{
                    return <Item key={ele.id} {...ele} removeQuote={removeQuote} editQuote={editQuote}/>
                })
            }
        </div>
    )
}
export default List