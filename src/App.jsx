import { useState } from "react"

const App = ()=>{
  let [num, setNum] = useState(0);
  const increaseNum = ()=>{
    setNum(num + 1);
  }
  const decreaseNum = ()=>{
    setNum(num - 1)
  }
  return(
    <div>
       The value of num is {num}
       <button onClick={increaseNum}>increase num</button>
       <button onClick={decreaseNum}>decrease num</button>
    </div>
  )
}
export default App;