import { useState } from 'react'
import '../styles/App.css'
import Hallo from '../components/hallo'
import Input from '../components/input'
import Button from '../components/button'

function App() {
  const [form, setForm] = useState({
    email: "",
    password: ""
  })
  const handleChange = () => {
    setForm({
      ...form,
      [e.target.name]: e.target.value}
    )
  }
  const handleClick = (e) => {
    e.preventDefault();
    console.log(form)
    alert("cekkkkk")
  }

  return (
    <>
      <Input
        label="email"
        type="email"
        value={form.email}
        onChange={handleChange}
        placeholder="Enter your email" />

        <Input
          label="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Enter your password" />

          <Button type="submit" onClick={handleClick}>
            Submit
          </Button>

    </>
  )
}

export default App
