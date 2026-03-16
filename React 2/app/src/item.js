import React, { use, useState } from "react";
import EditQuote from "./editQuote";
const Item = (props) => {
  const { id, name, body, removeQuote ,editQuote } = props;
  const [toggle, setToggle] = useState(false);
  const handleRemove = () => {
    const ask = window.confirm("Are you sure?");
    if (ask) {
      removeQuote(id);
    }
  };
  const handletoggle=()=>{
    setToggle(!toggle)
  }
  return (
    <div>
      {toggle ? (
        <div>
            <EditQuote  id={id} name={name} body={body} editQuote={editQuote} handletoggle={handletoggle} />
            <button onClick={handletoggle}>Cancel</button>
        </div>
      ) : (
        <div>
          <blockquote>
            {body}-{name}
          </blockquote>
          <button onClick={handleRemove}>Remove</button>
          <button onClick={handletoggle}>Edit</button>
        </div>
      )}
    </div>
  );
};
export default Item;
