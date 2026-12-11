import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { construireLienWhatsApp } from '../utils/whatsapp'
import { enregistrerCommande } from '../utils/commandes'
import './Cart.css'

function Cart() {
  const { panier, total, changerQuantite, retirer, viderPanier } = useCart()
  const [client, setClient] = useState({ nom: '', telephone: '', adresse: '' })
  const [erreur, setErreur] = useState('')
  const [envoi, setEnvoi] = useState(false)

  function handleChange(e) {
    setClient({ ...client, [e.target.name]: e.target.value })
  }

  async function handleCommander() {
    if (!client.nom.trim() || !client.telephone.trim() || !client.adresse.trim()) {
      setErreur('Merci de remplir ton nom, ton téléphone et ton adresse.')
      return
    }
    setErreur('')
    setEnvoi(true)

    try {
      const numero = await enregistrerCommande(client, panier)
      const lien = construireLienWhatsApp(client, panier, total, numero)
      window.open(lien, '_blank')
      viderPanier()
    } catch (e) {
      setErreur('Impossible d’enregistrer la commande : ' + e.message)
    } finally {
      setEnvoi(false)
    }
  }


  if (panier.length === 0) {
    return (
      <main className="cart">
        <h1 className="cart-title">Mon panier</h1>
        <p className="cart-vide">Ton panier est vide.</p>
        <Link to="/boutique" className="cart-btn">Découvrir la boutique</Link>
      </main>
    )
  }

  return (
    <main className="cart">
      <h1 className="cart-title">Mon panier</h1>

      <div className="cart-lignes">
        {panier.map((l) => (
          <div className="cart-ligne" key={`${l.id}-${l.taille}`}>
            <img src={l.image} alt={l.nom} />

            <div className="cart-infos">
              <h3>{l.nom}</h3>
              {l.taille && <p className="cart-taille">Taille : {l.taille}</p>}
              <p className="cart-prix">{l.prix.toLocaleString('fr-FR')} FCFA</p>

              <div className="cart-actions">
                <div className="cart-quantite">
                  <button onClick={() => changerQuantite(l.id, l.taille, l.quantite - 1)}>−</button>
                  <span>{l.quantite}</span>
                  <button onClick={() => changerQuantite(l.id, l.taille, l.quantite + 1)}>+</button>
                </div>
                <button className="cart-retirer" onClick={() => retirer(l.id, l.taille)}>
                  Retirer
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-resume">
        <div className="cart-total">
          <span>Total</span>
          <strong>{total.toLocaleString('fr-FR')} FCFA</strong>
        </div>
        <Link to="/boutique" className="cart-continuer">Continuer mes achats</Link>
      </div>

      <div className="cart-form">
        <h2>Tes informations</h2>

        <input
          type="text"
          name="nom"
          placeholder="Ton nom complet"
          value={client.nom}
          onChange={handleChange}
        />
        <input
          type="tel"
          name="telephone"
          placeholder="Ton numéro de téléphone"
          value={client.telephone}
          onChange={handleChange}
        />
        <textarea
          name="adresse"
          placeholder="Adresse de livraison (ville, quartier, repère)"
          rows="3"
          value={client.adresse}
          onChange={handleChange}
        />

        {erreur && <p className="cart-erreur">{erreur}</p>}

        <button className="cart-whatsapp" onClick={handleCommander} disabled={envoi}>
          {envoi ? 'Enregistrement...' : 'Commander sur WhatsApp'}
        </button>
      </div>
    </main>
  )
}

export default Cart