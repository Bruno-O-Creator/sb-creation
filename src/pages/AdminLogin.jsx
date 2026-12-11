import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import './Admin.css'

function AdminLogin() {
  const [email, setEmail] = useState('')
  const [motDePasse, setMotDePasse] = useState('')
  const [erreur, setErreur] = useState('')
  const [chargement, setChargement] = useState(false)
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setErreur('')
    setChargement(true)

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password: motDePasse,
    })

    setChargement(false)

    if (error) {
      setErreur('Email ou mot de passe incorrect.')
      return
    }
    navigate('/admin')
  }

  return (
    <main className="admin-login">
      <form className="admin-login-box" onSubmit={handleSubmit}>
        <h1>Espace admin</h1>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Mot de passe"
          value={motDePasse}
          onChange={(e) => setMotDePasse(e.target.value)}
          required
        />
        {erreur && <p className="admin-erreur">{erreur}</p>}
        <button type="submit" disabled={chargement}>
          {chargement ? 'Connexion...' : 'Se connecter'}
        </button>
      </form>
    </main>
  )
}

export default AdminLogin