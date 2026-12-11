import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { supabase } from '../supabase'
import {
  chargerProduits,
  envoyerPhoto,
  ajouterProduit,
  modifierProduit,
  supprimerProduit,
} from '../utils/admin'
import './Admin.css'

const CATEGORIES = [
  { slug: 'vetements', nom: 'Vêtements' },
  { slug: 'chaussures', nom: 'Chaussures' },
  { slug: 'sacs', nom: 'Sacs' },
  { slug: 'montres', nom: 'Montres' },
  { slug: 'accessoires', nom: 'Accessoires' },
]

const FORM_VIDE = {
  nom: '',
  prix: '',
  categorie: 'vetements',
  stock: '',
  tailles: '',
  couleur: '',
  nouveau: true,
}

function AdminProduits() {
  const navigate = useNavigate()
  const [produits, setProduits] = useState([])
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState('')
  const [form, setForm] = useState(FORM_VIDE)
  const [photo, setPhoto] = useState(null)
  const [envoi, setEnvoi] = useState(false)

  async function recharger() {
    try {
      const liste = await chargerProduits()
      setProduits([...liste].sort((a, b) => a.id - b.id))
      setErreur('')
    } catch (e) {
      setErreur(e.message)
    }
    setChargement(false)
  }

  useEffect(() => {
    async function verifier() {
      const { data } = await supabase.auth.getSession()
      if (!data.session) {
        navigate('/admin/login')
        return
      }
      recharger()
    }
    verifier()
  }, [])

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
  }

  async function handleAjouter(e) {
    e.preventDefault()
    setErreur('')

    if (!form.nom.trim() || !form.prix || form.stock === '') {
      setErreur('Nom, prix et stock sont obligatoires.')
      return
    }

    setEnvoi(true)
    try {
      let image = null
      if (photo) {
        image = await envoyerPhoto(photo)
      }

      const tailles = form.tailles
        .split(',')
        .map((t) => t.trim())
        .filter((t) => t !== '')

      await ajouterProduit({
        nom: form.nom.trim(),
        prix: Number(form.prix),
        categorie: form.categorie,
        stock: Number(form.stock),
        tailles,
        couleur: form.couleur.trim() || null,
        nouveau: form.nouveau,
        image,
      })

      setForm(FORM_VIDE)
      setPhoto(null)
      e.target.reset()
      await recharger()
    } catch (err) {
      setErreur(err.message)
    }
    setEnvoi(false)
  }

  async function handleChamp(id, champ, valeur) {
    try {
      const modifie = await modifierProduit(id, { [champ]: Number(valeur) })
      setProduits((anciens) =>
        anciens.map((p) => (p.id === id ? { ...p, ...modifie } : p))
      )
    } catch (err) {
      setErreur(err.message)
    }
  }

  async function handleSupprimer(produit) {
    if (!window.confirm(`Supprimer « ${produit.nom} » ?`)) return
    try {
      await supprimerProduit(produit.id)
      await recharger()
    } catch (err) {
      setErreur(
        'Suppression impossible (produit déjà commandé ?). Mets plutôt son stock à 0. ' +
          err.message
      )
    }
  }

  if (chargement) {
    return <main className="admin"><p>Chargement...</p></main>
  }

  return (
    <main className="admin">
      <div className="admin-entete">
        <h1>Produits</h1>
        <Link to="/admin" className="admin-deco">← Tableau de bord</Link>
      </div>

      {erreur && <p className="admin-erreur">{erreur}</p>}

      <section className="admin-section">
        <h2>Ajouter un produit</h2>
        <form className="admin-form" onSubmit={handleAjouter}>
          <input name="nom" placeholder="Nom du produit" value={form.nom} onChange={handleChange} />
          <input name="prix" type="number" min="0" placeholder="Prix en FCFA" value={form.prix} onChange={handleChange} />
          <select name="categorie" value={form.categorie} onChange={handleChange}>
            {CATEGORIES.map((c) => (
              <option key={c.slug} value={c.slug}>{c.nom}</option>
            ))}
          </select>
          <input name="stock" type="number" min="0" placeholder="Stock" value={form.stock} onChange={handleChange} />
          <input name="tailles" placeholder="Tailles (ex : S, M, L, XL) — vide si aucune" value={form.tailles} onChange={handleChange} />
          <input name="couleur" placeholder="Couleur" value={form.couleur} onChange={handleChange} />

          <label className="admin-fichier">
            Photo
            <input type="file" accept="image/*" onChange={(e) => setPhoto(e.target.files[0] || null)} />
          </label>

          <label className="admin-check">
            <input type="checkbox" name="nouveau" checked={form.nouveau} onChange={handleChange} />
            Afficher le badge « Nouveau »
          </label>

          <button type="submit" disabled={envoi}>
            {envoi ? 'Envoi en cours...' : 'Ajouter le produit'}
          </button>
        </form>
      </section>

      <section className="admin-section">
        <h2>Mes produits ({produits.length})</h2>

        {produits.map((p) => (
          <div className="admin-produit" key={p.id}>
            {p.image ? (
              <img src={p.image} alt={p.nom} />
            ) : (
              <div className="admin-produit-vide">Pas de photo</div>
            )}

            <div className="admin-produit-infos">
              <strong>{p.nom}</strong>
              <span>{p.categorie}</span>

              <div className="admin-produit-champs">
                <label>
                  Prix
                  <input
                    type="number"
                    min="0"
                    defaultValue={p.prix}
                    key={`prix-${p.id}-${p.prix}`}
                    onBlur={(e) =>
                      Number(e.target.value) !== p.prix && handleChamp(p.id, 'prix', e.target.value)
                    }
                  />
                </label>
                <label>
                  Stock
                  <input
                    type="number"
                    min="0"
                    defaultValue={p.stock}
                    key={`stock-${p.id}-${p.stock}`}
                    onBlur={(e) =>
                      Number(e.target.value) !== p.stock && handleChamp(p.id, 'stock', e.target.value)
                    }
                  />
                </label>
              </div>

              <button className="admin-suppr" onClick={() => handleSupprimer(p)}>
                Supprimer
              </button>
            </div>
          </div>
        ))}
      </section>
    </main>
  )
}

export default AdminProduits