import { useState } from 'react'
import './styles/App.css'
import Hallo from './components/hallo'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Hallo name="irwan" umur={25} kelas="XII" />
    <Hallo name="yazid" umur={18} kelas="X" />
    
      
    </>
  )
}

export default App
