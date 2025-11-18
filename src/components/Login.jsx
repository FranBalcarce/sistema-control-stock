import { useState } from 'react'
import './Login.css'

const Login = ({ onLogin, errorMessage }) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    onLogin({ username, password })
  }

  return (
    <div className="login-card">
      <h1>🔐 Control de Stock</h1>
      <p className="login-subtitle">Ingresá tus credenciales para continuar</p>
      <form className="login-form" onSubmit={handleSubmit}>
        <label>
          Usuario
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Ej: admin"
            autoComplete="username"
            required
          />
        </label>
        <label>
          Contraseña
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••"
            autoComplete="current-password"
            required
          />
        </label>
        {errorMessage && <p className="login-error">{errorMessage}</p>}
        <button type="submit" className="btn btn-primary login-button">
          Ingresar
        </button>
      </form>
    </div>
  )
}

export default Login


