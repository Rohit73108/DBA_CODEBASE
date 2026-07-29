import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(10000000)
  console.log("hello react");
  

  return (
    <>
        <h1>count:{count}</h1>
       <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          increment
        </button>
      </>
  )
}

export default App
