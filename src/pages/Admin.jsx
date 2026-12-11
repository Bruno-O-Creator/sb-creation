import { useState, useEffect } from 'react'
import { useNavigate, Link} from 'react-router-dom'
import { supabase } from '../supabase'
import { chargerCommandes, changerStatut, chargerProduits } from '../utils/admin'
import './Admin.css'

const STATUTS = ['en_attente', 'confirmee', 'livree', 'annulee']

const LIBELLES = {
  en_attente: 'En attente',
  confirmee: 'Confirmée',
  livree: 'Livrée',
  annulee: 'Annulée',
}

function memeJour(dateTexte) {
  const d = new Date(dateTexte)
  const auj = new Date()
  return (
    d.getDate() === auj.getDate() &&
    d.getMonth() === auj.getMonth() &&
    d.getFullYear() === auj.getFullYear()
  )
}

function Admin() {
  const navigate = useNavigate()
  const [commandes, setCommandes] = useState([])
  const [produits, setProduits] = useState([])
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState('')

  async function tout_charger() {
    try {
      const [c, p] = await Promise.all([chargerCommandes(), chargerProduits()])
      setCommandes(c)
      setProduits(p)
    } catch (e) {
      setErreur(e.message)
    }
    setChargement(false)
  }

useEffect(() => {
  let minuteur

  async function verifier() {
    const { data } = await supabase.auth.getSession()
    if (!data.session) {
      navigate('/admin/login')
      return
    }
    tout_charger()
    minuteur = setInterval(tout_charger, 30000)
  }
  verifier()

  return () => clearInterval(minuteur)
}, [])

async function handleStatut(id, statut) {
  try {
    const modifiee = await changerStatut(id, statut)

    // 1. Mise à jour immédiate de la liste
    setCommandes((anciennes) =>
      anciennes.map((c) =>
        c.id === id ? { ...c, statut: modifiee.statut } : c
      )
    )

    // 2. Rechargement pour le stock et les alertes
    const [c, p] = await Promise.all([chargerCommandes(), chargerProduits()])
    console.log(
      'Statut reçu après rechargement :',
      c.find((x) => x.id === id)?.statut
    )
    setCommandes(c)
    setProduits(p)
  } catch (e) {
    console.error('Erreur :', e.message)
    setErreur(e.message)
  }
}

  async function deconnexion() {
    await supabase.auth.signOut()
    navigate('/admin/login')
  }

  if (chargement) {
    return <main className="admin"><p>Chargement...</p></main>
  }

  const commandesDuJour = commandes.filter((c) => memeJour(c.created_at))
  const valides = (liste) =>
  liste.filter((c) => c.statut === 'confirmee' || c.statut === 'livree')
  const ventesDuJour = valides(commandesDuJour).reduce((s, c) => s + c.total, 0)
  const ventesTotal = valides(commandes).reduce((s, c) => s + c.total, 0)
  const epuises = produits.filter((p) => p.stock === 0)
  const presqueFinis = produits.filter((p) => p.stock > 0 && p.stock <= 3)

  return (
    <main className="admin">
      <div className="admin-entete">
        <h1>Tableau de bord</h1>
        <button className="admin-deco" onClick={deconnexion}>Déconnexion</button>
        <Link to="/admin/produits" className="admin-deco">Produits</Link>
      </div>

      {erreur && <p className="admin-erreur">{erreur}</p>}

      <div className="admin-cartes">
        <div className="admin-carte">
          <span>Commandes aujourd’hui</span>
          <strong>{commandesDuJour.length}</strong>
        </div>
        <div className="admin-carte">
          <span>Ventes confirmées aujourd’hui</span>
          <strong>{ventesDuJour.toLocaleString('fr-FR')} FCFA</strong>
        </div>
        <div className="admin-carte">
          <span>Ventes totales</span>
          <strong>{ventesTotal.toLocaleString('fr-FR')} FCFA</strong>
        </div>
        <div className="admin-carte">
          <span>Commandes en attente</span>
          <strong>{commandes.filter((c) => c.statut === 'en_attente').length}</strong>
        </div>
      </div>

      <section className="admin-section">
        <h2>⚠️ Stock</h2>
        {epuises.length === 0 && presqueFinis.length === 0 && (
          <p className="admin-ok">Tout est en stock.</p>
        )}
        {epuises.map((p) => (
          <p key={p.id} className="admin-alerte rouge">
            {p.nom} : <strong>épuisé</strong>
          </p>
        ))}
        {presqueFinis.map((p) => (
          <p key={p.id} className="admin-alerte orange">
            {p.nom} : plus que <strong>{p.stock}</strong>
          </p>
        ))}
      </section>

      <section className="admin-section">
        <h2>Commandes</h2>
        {commandes.length === 0 && <p>Aucune commande pour le moment.</p>}

        {commandes.map((c) => (
          <div className="admin-commande" key={c.id}>
            <div className="admin-commande-haut">
              <strong>Commande n°{c.id}</strong>
              <span>{new Date(c.created_at).toLocaleString('fr-FR')}</span>
            </div>

            <p>{c.client_nom} · {c.client_telephone}</p>
            <p className="admin-adresse">{c.client_adresse}</p>

            <ul>
              {c.commande_lignes.map((l) => (
                <li key={l.id}>
                  {l.quantite} x {l.nom}
                  {l.taille ? ` (${l.taille})` : ''}
                </li>
              ))}
            </ul>

            <div className="admin-commande-bas">
              <strong>{c.total.toLocaleString('fr-FR')} FCFA</strong>
              <select
                value={c.statut}
                onChange={(e) => handleStatut(c.id, e.target.value)}
              >
                {STATUTS.map((s) => (
                  <option key={s} value={s}>{LIBELLES[s]}</option>
                ))}
              </select>
            </div>
          </div>
        ))}
      </section>
    </main>
  )
}

export default Admin