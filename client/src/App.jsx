import { useState,useEffect } from 'react'

import './App.css'

function App() {
  const [message, setMessage] = useState("")

  useEffect(()=>{
    fetch("http://localhost:4000/api/message")
      .then((res)=> res.json())
      .then((data)=> setMessage(data.message))
      .catch((err)=>{
        console.error("error",err)
      })
  },[])

  return (
    <>
      <h1>Welcome to chaicode server</h1>
      <h3>DATA {message}</h3>
    </>
  )
}

export default App
