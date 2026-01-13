import { useNavigate } from "react-router-dom"
import { useState } from "react"

function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  function handleLogin(e) {
    e.preventDefault()
    navigate("/home")    
  }

  return (
    <div>
      <h2>Login</h2>

      <form onSubmit={handleLogin}>
    <input placeholder="Email" onChange={e=>setEmail(e.target.value)} /><br />
    <input placeholder="Password" onChange={e=>setPassword(e.target.value)} /><br />

        <button type="submit">Login</button>
      </form>
    </div>
  )
}

export default Login
