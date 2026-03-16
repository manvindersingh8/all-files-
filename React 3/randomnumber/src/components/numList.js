import React from "react";
import { useSelector } from "react-redux";
import { increment, decrement, removesingle } from "../store/actions";
import { useDispatch } from "react-redux";
const NumberList = (props) => {
  const dispatch = useDispatch();
  const numbers = useSelector((state) => state.number);
  const increase = (id) => {
    dispatch(increment(id));
  };
  const decrease = (id) => {
    dispatch(decrement(id));
  };
  const removeelement = (id) => {
    dispatch(removesingle(id));
  };
  return (
    
    <>
    <div className='component'>
      <h3>Number List</h3>
      <ul>
        {numbers.map((ele) => {
          return (
            <li key={ele.id}>
              {ele.value}
              <button
                onClick={() => {
                  increase(ele.id);
                }}
              >
                +
              </button>
              <button
                onClick={() => {
                  decrease(ele.id);
                }}
              >
                -
              </button>
              <button
                onClick={() => {
                  removeelement(ele.id);
                }}
              >
                x
              </button>
            </li>
          );
        })}
      </ul>
      </div>
    </>
  );
};
export default NumberList;
