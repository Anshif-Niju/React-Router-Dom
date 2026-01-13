import { useNavigate } from "react-router-dom"
import { useState } from "react"

function Register() {
  const navigate = useNavigate()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  function handleSubmit(e) {
    e.preventDefault()
    navigate("/login")  
  }

  return (
    <div>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Name" onChange={e=>setName(e.target.value)} /><br />
        <input placeholder="Email" onChange={e=>setEmail(e.target.value)} /><br />
        <input placeholder="Password" onChange={e=> setPassword(e.target.value)} /><br />
        <button type="submit">Register</button>
      </form>
    </div>
  )
}

export default Register
