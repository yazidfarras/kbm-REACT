import './App.css'
import { useState } from 'react'

function App() {

  // const [nama, setNama] = useState('')
const [ketik, setKetik] = useState('')


const handleSubmit = (event) => {
  event.preventDefault()
  alert(`form di submit: ${ketik}`)
  
}

const handleChange = (event) => {
  setKetik(event.target.value)
}



  // function handleClick() {
  //   alert('button di klik')
  // } 

  // const handleClick = () => {
  //   alert('button di klik')
  // }

  // const handleChange = (event) => {
  //   setNama(event.target.value)    
  // }

  return (
    <>
    <h2>belajar event handler</h2>
    {/* <button onClick={handleClick}>click saya</button>

    <input 
    type="text" 
    name='nama' 
    value={nama} 
    onChange={() => handleChange(event)}/>
      <h1> {nama}</h1> */}
      <form onSubmit={handleSubmit}>
        <input type="text" name='ketik' value={ketik} onChange={handleChange} />
        <button>Submit</button>
        <p>{ketik}</p>
      </form>
    </>
  )
}

export default App
