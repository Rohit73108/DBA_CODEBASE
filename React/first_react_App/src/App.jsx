import React, { useState } from 'react'

function App() {
   const [state , setState]=useState(10)
   console.log("hello");
   let handleClick=()=>{
    setState(state+4);
   }
   
  return (
    <div>
    <button>counter={state}</button>
      <button onClick={handleClick}>Counter</button>
    </div>
    
    
    
  )
}

export default App