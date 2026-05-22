import { useState } from 'react'
import './App.css'

function App() {
  // usestate
  const [count, setCount] = useState(0)
 
 

  return (
    <>
    <h1>{count}</h1>
     <button onClick={() => setCount(Math.max(0, count - 1))}>minus</button>
      <button onClick={() => setCount(Math.min(10, count + 1))}>plus</button>
      
    </>
  )
}

export default App
