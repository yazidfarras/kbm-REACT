import Navbar from '../components/Navbar'
import "../styles/App.css"
import {getData} from '../utils/API'
import { useEffect, useState } from 'react'


function Home() {

  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const data = await getData();
      setUsers(data);
    } catch (error) {
      console.log(error);
    }
  }

   useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <>
    <Navbar />
      <h1 className="text-4xl font-bold mb-4">Hello World</h1>
      <p className="text-lg">Selamat datang di halaman Home</p>

      {users.map((user, index) => (
        <div key={user.id}>
          <h2>{user.title}</h2>
          <p>{user.body}</p>
        </div>
      ))}
    </>
  )
}

export default Home
