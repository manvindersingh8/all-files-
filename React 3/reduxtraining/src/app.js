import React from "react"
import {useSelector,useDispatch} from 'react-redux'
import CounterDisplay from "./counterDisplay"
import { increment , decrement, increaseby, reset} from "./actions"

function App() {
  const count=useSelector((state)=>state.count)
    const dispatch =useDispatch()
  return (
    <>
      <CounterDisplay count={count} />
      <button onClick={() => dispatch(increment())}>+1</button>
      <button onClick={() => dispatch(reset())}>reset</button>
      <button onClick={() => dispatch(increaseby(10))}>+10</button>
      <button onClick={() => dispatch(decrement())}>-1</button>

    </>
  )
}

export default App